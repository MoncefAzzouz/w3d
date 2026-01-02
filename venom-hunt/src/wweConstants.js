import * as THREE from 'three';

export const CONFIG = {
    minSeparation: 0.8,
    moveSpeed: 3.5,
    aiMoveSpeed: 2.2,
    scale: 1.15,
    camera: {
        heightMin: 6.5, heightMax: 8.5, backMin: 11.5, backMax: 16.0,
        side: 4.0, smoothPos: 0.10, smoothLook: 0.14, fovMin: 46, fovMax: 56, smoothFov: 0.06
    },
    damage: { light: 7, hard: 16 },
    stamina: { max: 100, costLight: 6, costHard: 14, regenIdle: 10, regenMoving: 5 },
    scaling: { damageMin: 0.6, speedMin: 0.7, moveMin: 0.75 },
    cooldowns: { light: 0.25, hard: 0.6 },
    hitWindows: {
        left: { start: 0.35, end: 0.80 },
        right: { start: 0.35, end: 0.80 },
        hard: { start: 0.45, end: 0.90 }
    },
    ranges: { light: { max: 1.6 }, hard: { max: 1.6 } },
    hitAngles: {
        light: 60 * (Math.PI / 180),
        hard: 70 * (Math.PI / 180)
    },
    knockback: { light: 0.25, hard: 0.45 },
    stun: { light: 0.25, hard: 0.45 },
    animSpeed: { light: 1.8, hard: 1.6 },
    shake: {
        light: { dur: 0.10, amp: 0.10 },
        hard: { dur: 0.18, amp: 0.28 }
    },
    hitStop: { lightMs: 45, hardMs: 70, timeScale: 0.20 }
};

export const RING_WALLS = { minX: -3.5, maxX: 3.5, minZ: -3.5, maxZ: 3.5 };

export const ASSETS = {
    ring: 'https://raw.githubusercontent.com/enigma-glitch11/1ARENA/main/ring.glb',
    cena: 'https://raw.githubusercontent.com/enigma-glitch11/1CENA/main/final%20version%20john%20cenaaa.glb',
    rock: 'https://raw.githubusercontent.com/enigma-glitch11/1ROCK/main/rock%20final%20version.glb'
};

export const TAUNTS = {
    CENA: {
        common: ["That all you got?", "Swing harder, grandma!", "Wake up!", "You trained on TikTok, huh?", "Is this a fight or a warm-up?"],
        rare: ["Baby punches? Cute.", "Nice movie muscles.", "I can't see YOU, but I can hit you."],
        lowHP: ["Not done yet…", "You’ll need more than that.", "Still standin’!"]
    },
    ROCK: {
        common: ["Stay down, jabroni!", "That’s cute.", "Come on, entertain me.", "You're slow, kid.", "Try again, invisible man.", "You call that fighting?", "I'm not even sweating."],
        rare: ["I lift more fans than you lift weights.", "You're built like a meme.", "Try again."],
        lowHP: ["Not today…", "I've been hit harder by stunt props.", "You’re trying—kinda.", "Alright… now I’m awake."]
    }
};
