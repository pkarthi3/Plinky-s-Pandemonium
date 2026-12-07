export class LevelUI extends Phaser.Scene {
    constructor() {
        super('LevelUI');
    }

    init(data) {
        this.levelKey = data.level;
    }

    preload() {
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.tilemapTiledJSON('uiBackgroundMap', 'assets/uiBG.tmj');
    }
    
    create() {

        // Creating map.
        this.map = this.add.tilemap('uiBackgroundMap');
        var tileset = this.map.addTilesetImage('resized_tp', 'tilemap');
        this.map.createLayer("UIBackground", tileset, 0, 0);
        console.log('done');
    }
}   