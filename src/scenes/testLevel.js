export class TestLevel extends Phaser.Scene {

    constructor() {
        super('TestLevel');
    }
    
    preload() {
        // Tileset map preloads.

        // Entity sprite preloads.

        // Audio preloads.

    }

    create() {
        // Setting world physics.
        this.lastTime = 0;
        this.physics.world.TILE_BIAS = 32;
    }
}

