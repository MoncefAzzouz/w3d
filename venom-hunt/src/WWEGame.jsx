import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader';
import { CONFIG, RING_WALLS, ASSETS, TAUNTS } from './wweConstants';
import './WWEGame.css';

const WWEGame = () => {
    const containerRef = useRef(null);
    const [gameState, setGameState] = useState('LOADING');
    const [p1Hp, setP1Hp] = useState(180);
    const [p2Hp, setP2Hp] = useState(180);
    const [p1Stamina, setP1Stamina] = useState(100);
    const [p2Stamina, setP2Stamina] = useState(100);
    const [timer, setTimer] = useState('5:00');
    const [koMessage, setKoMessage] = useState({ visible: false, text: '' });
    const [taunts, setTaunts] = useState({ p1: { text: '', visible: false }, p2: { text: '', visible: false } });

    const game = useRef({
        scene: null, camera: null, renderer: null, clock: null,
        players: { p1: null, p2: null },
        keys: { w: false, a: false, s: false, d: false },
        camLook: new THREE.Vector3(),
        camPosTarget: new THREE.Vector3(),
        camLookTarget: new THREE.Vector3(),
        shakeTime: 0, shakeAmp: 0,
        tauntLockUntil: 0,
        matchState: { active: true, timeRemaining: 300 }
    });

    useEffect(() => {
        init();
        return () => {
            if (game.current.renderer) game.current.renderer.dispose();
            window.removeEventListener('keydown', onKeyDown);
            window.removeEventListener('keyup', onKeyUp);
        };
    }, []);

    const init = () => {
        const g = game.current;
        g.scene = new THREE.Scene();
        g.scene.background = new THREE.Color(0x050505);

        g.camera = new THREE.PerspectiveCamera(50, window.innerWidth / window.innerHeight, 0.1, 1000);

        g.renderer = new THREE.WebGLRenderer({ antialias: true });
        g.renderer.setSize(window.innerWidth, window.innerHeight);
        g.renderer.shadowMap.enabled = true;
        containerRef.current.appendChild(g.renderer.domElement);

        const ambient = new THREE.AmbientLight(0xffffff, 0.8);
        g.scene.add(ambient);

        const spot = new THREE.SpotLight(0xffffff, 500);
        spot.position.set(0, 15, 0);
        spot.angle = Math.PI / 4;
        spot.penumbra = 0.3;
        spot.castShadow = true;
        g.scene.add(spot);

        g.clock = new THREE.Clock();

        window.addEventListener('keydown', onKeyDown);
        window.addEventListener('keyup', onKeyUp);

        loadAssets();
    };

    const onKeyDown = (e) => {
        const k = e.key.toLowerCase();
        if (game.current.keys.hasOwnProperty(k)) game.current.keys[k] = true;
        const p1 = game.current.players.p1;
        if (p1 && !p1.isDead && p1.stunTimer <= 0) {
            if (k === 'j') p1.punch('left');
            if (k === 'k') p1.punch('right');
            if (k === 'l') p1.punch('hard');
        }
    };

    const onKeyUp = (e) => {
        const k = e.key.toLowerCase();
        if (game.current.keys.hasOwnProperty(k)) game.current.keys[k] = false;
    };

    const loadAssets = () => {
        const loader = new GLTFLoader();
        const assets = {};
        let loadedCount = 0;
        const total = 3;

        const checkDone = () => {
            loadedCount++;
            if (loadedCount === total) {
                buildScene(assets);
                setGameState('MENU');
                animate();
            }
        };

        loader.load(ASSETS.ring, (gltf) => { assets.ring = gltf; checkDone(); });
        loader.load(ASSETS.cena, (gltf) => { assets.cena = gltf; checkDone(); });
        loader.load(ASSETS.rock, (gltf) => { assets.rock = gltf; checkDone(); });
    };

    const buildScene = (assets) => {
        const g = game.current;
        g.scene.add(assets.ring.scene);

        g.players.p1 = new Wrestler(assets.cena, 'John Cena', 'p1');
        g.players.p2 = new Wrestler(assets.rock, 'The Rock', 'p2');

        g.players.p1.mesh.position.set(-1.5, 0.05, 0);
        g.players.p2.mesh.position.set(1.5, 0.05, 0);
        g.scene.add(g.players.p1.mesh);
        g.scene.add(g.players.p2.mesh);
    };

    class Wrestler {
        constructor(gltf, name, role) {
            this.mesh = gltf.scene.clone();
            this.name = name;
            this.role = role;
            this.mixer = new THREE.AnimationMixer(this.mesh);
            this.actions = {};
            this.health = 180;
            this.stamina = 100;
            this.isDead = false;
            this.stunTimer = 0;
            this.cooldown = 0;

            gltf.animations.forEach(clip => {
                this.actions[clip.name.toLowerCase()] = this.mixer.clipAction(clip);
            });
            this.playAction('idle');
        }

        playAction(name) {
            const next = this.actions[name];
            if (!next) return;
            if (this.currentAction) this.currentAction.fadeOut(0.2);
            next.reset().fadeIn(0.2).play();
            this.currentAction = next;
        }

        punch(type) {
            if (this.cooldown > 0 || this.stamina < (type === 'hard' ? CONFIG.stamina.costHard : CONFIG.stamina.costLight)) return;
            const anim = type === 'hard' ? 'hard_punch' : (type === 'left' ? 'left_punch' : 'right_punch');
            this.playAction(anim);
            this.cooldown = type === 'hard' ? CONFIG.cooldowns.hard : CONFIG.cooldowns.light;
            this.stamina -= (type === 'hard' ? CONFIG.stamina.costHard : CONFIG.stamina.costLight);
        }

        update(dt) {
            this.mixer.update(dt);
            if (this.cooldown > 0) this.cooldown -= dt;
            if (this.stunTimer > 0) this.stunTimer -= dt;
            this.stamina = Math.min(100, this.stamina + CONFIG.stamina.regenIdle * dt);
        }
    }

    const animate = () => {
        requestAnimationFrame(animate);
        const g = game.current;
        const dt = g.clock.getDelta();

        if (gameState === 'PLAYING') {
            g.players.p1.update(dt);
            g.players.p2.update(dt);
            updateCamera(dt);
        }
        g.renderer.render(g.scene, g.camera);
    };

    const updateCamera = (dt) => {
        const g = game.current;
        const p1 = g.players.p1.mesh.position;
        const p2 = g.players.p2.mesh.position;
        const mid = new THREE.Vector3().lerpVectors(p1, p2, 0.5);
        g.camera.position.lerp(new THREE.Vector3(mid.x, 7, mid.z + 10), 0.1);
        g.camera.lookAt(mid);
    };

    return (
        <div className="wwe-game-wrapper">
            <div ref={containerRef} id="game-container"></div>
            {gameState === 'MENU' && (
                <div id="start-menu">
                    <h1 className="menu-title">WWE SHOWDOWN</h1>
                    <button className="menu-btn" onClick={() => setGameState('PLAYING')}>PLAY</button>
                </div>
            )}
            {gameState === 'PLAYING' && (
                <div id="ui-layer">
                    <div className="hud-top">
                        <div className="timer-box"><div className="timer-val">{timer}</div></div>
                    </div>
                    <div className="hud-bottom">
                        <div className="fighter-card">
                            <div className="name-plate">PLAYER 1</div>
                            <div className="health-track"><div className="health-fill" style={{ width: `${(p1Hp / 180) * 100}%` }}></div></div>
                            <div className="stamina-track"><div className="stamina-fill" style={{ width: `${p1Stamina}%` }}></div></div>
                        </div>
                        <div className="fighter-card">
                            <div className="name-plate">PLAYER 2</div>
                            <div className="health-track"><div className="health-fill" style={{ width: `${(p2Hp / 180) * 100}%` }}></div></div>
                            <div className="stamina-track"><div className="stamina-fill" style={{ width: `${p2Stamina}%` }}></div></div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

export default WWEGame;
