export class LevelUI extends Phaser.Scene {
    init(data){
        this.levelKey = data.levelKey;
    }
    constructor(){
        super('LevelUI');
    }

    preload(){
        this.load.image('tilemap_transparent', 'assets/resized_tp_transparent.png');
        this.load.tilemapTiledJSON('uiSidebars', 'assets/levels/level ui alternate.tmj');
        this.load.image('plinky_icon', 'assets/entities/plinky.png');
    }
    create(){
        this.level = this.scene.get(this.levelKey);
        this.ui = this.add.tilemap('uiSidebars');
        let uiTiles = this.ui.addTilesetImage('resized_tp_transparent', 'tilemap_transparent');
        this.ui.createLayer('ui sidebar markers', uiTiles, 0, 0);
        this.scoreText = this.add.text(25, 25, "Score: " + this.level.player.score + "/" + this.level.targetScore, {fontSize: 30, wordWrap: {width: 200}});
        this.plinkyIcon = this.add.image(50, 100, 'plinky_icon').setScale(3);
        this.ballsText = this.add.text(90, 100, "x " + this.level.ballsLeft, {fontSize: 30});
        this.levelText = this.add.text(25, 150, "Level: " + this.level.level, {fontSize: 30});
        this.add.text(1100, 450, 'Buffs', {fontSize: 30});
        for (let buff of this.registry.get('buffs')){
            let i = 0;
            this.add.text(1100, 100 + i, buff);
            i++;
        }
        this.add.text(1085, 540, 'Debuffs', {fontSize: 30});
        for (let debuff of this.registry.get('debuffs')){
            let i = 0;
            this.add.text(1100, 590 + i, debuff);
            i++;
        }
        // to do: add buff/debuff icons for the buffs/debuffs that the player currently has
    }
    update(){
        this.scoreText.text = "Score: " + this.level.player.score + "/" + this.level.scoreThreshold;
        this.ballsText.text = "x " + this.level.player.ballsLeft;
    }
    
}