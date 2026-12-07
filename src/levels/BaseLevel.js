export class Level extends Phaser.Scene {
    constructor(levelName, levelmap) {
        super(levelName);
        this.map = levelmap;
    }
    preload(){
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.image('tilemap_transparent', 'assets/resized_tp_transparent.png');
        this.load.tilemapTiledJSON('level1', 'assets/levels/level 1.tmj');
        this.load.tilemapTiledJSON('level2', 'assets/levels/level 2.tmj');
        this.load.tilemapTiledJSON('level3', 'assets/levels/level 3.tmj');
        this.load.tilemapTiledJSON('level4', 'assets/levels/level 4.tmj');
        this.load.tilemapTiledJSON('level5', 'assets/levels/level 5.tmj');
        this.load.tilemapTiledJSON('level6', 'assets/levels/level 6.tmj');
        this.load.tilemapTiledJSON('level7', 'assets/levels/level 7.tmj');
        this.load.tilemapTiledJSON('level8', 'assets/levels/level 8.tmj');
        this.load.tilemapTiledJSON('level9', 'assets/levels/level 9.tmj');
        this.load.tilemapTiledJSON('level10', 'assets/levels/level 10.tmj');
        this.load.image('plinky', 'assets/tile_0280.png');
        this.load.image('gold', 'assets/tile_0001.png');
        this.load.image('bigGold', 'assets/tile_0002.png');
        this.load.image('platinum', 'assets/tile_0021.png');
        this.load.image('bigPlatinum', 'assets/tile_0022.png');
        this.load.image('diamond', 'assets/tile_0062.png');
        this.load.image('bigDiamond', 'assets/tile_0082.png');
        this.load.image('emerald', 'assets/tile_0102.png');
        this.load.image('heart', 'assets/tile_0041.png');
        this.load.image('spinner1', 'assets/tile_0369.png');
        this.load.image('spinner2', 'assets/tile_0372.png');
        this.load.image('platform1', 'assets/tile_0105.png');
        this.load.image('breakablePeg', 'assets/tile_0070.png');
        this.load.image('hiddenPeg', 'assets/tile_0091.png');
        this.load.image('specialPeg', 'assets/tile_0067.png');
        
    }
    create(){
        // placeholder values to set in the level proper
        this.targetScore = 0;
        this.totalBalls = 99;
    }
    update(){

    }
}