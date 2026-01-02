export const ASSETS = {
    rooftop: 'https://raw.githubusercontent.com/enigma-glitch11/1ARENA/main/rooftop%20final%20with%20colliders.glb',
    spiderman: 'https://raw.githubusercontent.com/enigma-glitch11/1SPIDEY/main/miles%20original.glb',
    venom: 'https://raw.githubusercontent.com/enigma-glitch11/1VENOM/main/VENOM%20FINAL%20VERSION%20%20(1).glb'
};

export const PHYSICS = {
    walkSpeed: 10,
    rotateSpeed: 4,
    gravity: -30,
    jumpForce: 12,
    snapDistance: 0.5,
    minSeparation: 1.5,
    chaseStartDistance: 15,
    chaseStopDistance: 25,
    venomRadius: 1.5
};

export const ATTACK_DATA = {
    spidey: {
        punch1: { bone: 'RightHand', start: 0.2, end: 0.5, damage: 15, radius: 0.8 },
        punch2: { bone: 'LeftHand', start: 0.3, end: 0.6, damage: 20, radius: 1.0 },
        kick1: { bone: 'RightFoot', start: 0.2, end: 0.5, damage: 25, radius: 1.0 },
        kick2: { bone: 'LeftFoot', start: 0.3, end: 0.6, damage: 30, radius: 1.2 },
        swingEnd: { bone: 'Root', start: 0, end: 1, damage: 50, radius: 2.0, normalized: true }
    },
    venom: {
        punch1: { bone: 'RightHand', start: 0.3, end: 0.6, damage: 20, radius: 1.2 },
        punch2: { bone: 'LeftHand', start: 0.3, end: 0.6, damage: 25, radius: 1.2 },
        jumpAttack: { bone: 'Root', start: 0.4, end: 0.8, damage: 40, radius: 3.0, normalized: true }
    }
};

export const DIALOGUE_POOLS = {
    intro: [
        { s: 'SPIDER-MAN', t: 'Just another night on the rooftops...' },
        { s: 'VENOM', t: 'PARKER! WE HAVE BEEN LOOKING FOR YOU!' },
        { s: 'SPIDER-MAN', t: 'Oh great, the grumpy space goo is back.' }
    ],
    combat_spidey: ["Missed me!", "Is that all you got?", "Maybe you need more fiber in your diet."],
    combat_venom: ["WE WILL FEAST UPON YOU!", "DIE, LITTLE SPIDER!", "THERE IS NO ESCAPE!"],
    hp50: [{ s: 'VENOM', t: 'YOU ARE WEAKENING!' }],
    hp25: [{ s: 'SPIDER-MAN', t: 'Okay, that actually hurt a little.' }],
    victory: [{ s: 'SPIDER-MAN', t: 'Go back to your puddle, Venom. NY is off-limits tonight.' }]
};
