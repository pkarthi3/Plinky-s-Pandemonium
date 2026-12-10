import { Plinky } from "../objects/plinky.js";
import { Spinner, Platform } from "../objects/levelObjects.js";

export class Level extends Phaser.Scene {
    constructor() {
        super('Level');
    }

    init() {
        this.level = this.registry.get('level') || 1;
        this.buffs = this.registry.get('buffs');
        this.debuffs = this.registry.get('debuffs');
        if (!this.buffs && !this.debuffs) {
            this.registry.set('buffs', []);
            this.registry.set('debuffs', []);
        }
        this.registry.set('total_score', 0);
    }
    preload(){
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.image('tilemap_transparent', 'assets/resized_tp_transparent.png');

        this.load.tilemapTiledJSON('level1', 'assets/levels/level 1.tmj');
        this.load.tilemapTiledJSON('level2', 'assets/levels/level 2.tmj');
        this.load.tilemapTiledJSON('level3', 'assets/levels/level 3.tmj');
        this.load.tilemapTiledJSON('level4', 'assets/levels/level 4.tmj');
        this.load.tilemapTiledJSON('level5', 'assets/levels/level 5.tmj');

        this.load.json('levels', 'src/levels.json');
        this.load.json('collectibles', 'src/collectibles.json');

        this.load.image('plinky', 'assets/tile_0280.png');

        this.load.image('gold', 'assets/tile_0001.png');
        this.load.image('bigGold', 'assets/tile_0002.png');
        this.load.image('platinum', 'assets/tile_0021.png');
        this.load.image('bigPlatinum', 'assets/tile_0022.png');
        this.load.image('diamond', 'assets/tile_0062.png');
        this.load.image('bigDiamond', 'assets/tile_0082.png');
        this.load.image('emerald', 'assets/tile_0102.png');
        this.load.image('heart', 'assets/tile_0041.png');
        
        this.load.image('pin', 'assets/tile_0369.png');
        this.load.image('spinner', 'assets/tile_0372.png');
        this.load.image('platform1', 'assets/tile_0105.png');
        this.load.image('breakablePeg', 'assets/tile_0070.png');
        this.load.image('hiddenPeg', 'assets/tile_0091.png');
        this.load.image('specialPeg', 'assets/tile_0067.png');
        
    }
   
    create(){
        this.pointer = this.input.activePointer;
        this.levels = this.cache.json.get('levels');
        this.collectibles = this.cache.json.get('collectibles');
        
        this.targetScore = this.levels[this.level-1].targetScore;
        this.totalBalls = this.levels[this.level-1].balls;
        this.ballsLeft = this.totalBalls;

        this.map = this.add.tilemap(this.levels[this.level-1].levelmap);
        let tilemap = this.map.addTilesetImage('resized_tp', 'tilemap');
        let tilemap_transparent = this.map.addTilesetImage('resized_tp_transparent', 'tilemap_transparent');
        this.background = this.map.createLayer('background', tilemap, 0, 0);
        this.dividers = this.map.createLayer('scoring areas', tilemap_transparent, 0, 0);
        this.dividers.setCollisionBetween(1, 2000);
        this.physics.world.bounds.setTo(256, 0, 768, 5000);

        this.pinsGroup = this.add.group('pinGroup');
        let obj = this.map.getObjectLayer('pins');
        if (obj) {
            for (let p of obj.objects) {
                var pin = this.physics.add.staticSprite(p.x + 16, p.y - 16, 'pin');
                pin.setScale(2);
                pin.body.setCircle(pin.width).setOffset(-8,-8);
                this.pinsGroup.add(pin);
        }
        }

        let spin_obj = this.map.getObjectLayer('spinners');
        this.spinnersGroup = this.add.group('spinnersGroup');
        if (spin_obj) {
            for (let s of spin_obj.objects) {
                var spinner = new Spinner(this, s.x + 16, s.y - 16);
                spinner.setScale(2);
                this.spinnersGroup.add(spinner);
            }
        }

        let plat_obj = this.map.getObjectLayer('diagonal platforms');
        this.platGroup = this.add.group('platGroup');
        if (plat_obj) {
            for (let p of plat_obj.objects) {
                var platform = new Platform(this, p.x + 16, p.y - 16);
                platform.angle = p.rotation;
                platform.setScale(2);
                this.platGroup.add(platform);
            }
        }

        this.collectibleGroup = this.add.group('collectibleGroup');
        let objects = this.map.getObjectLayer('collectibles');
        for (let obj of objects.objects) {
            let objType = obj.properties[0].value;
            let item = this.physics.add.staticSprite(obj.x + 16, obj.y - 16, this.collectibles[objType].sprite);
            item.setScale(2);
            item.body.setCircle(item.width/2);
            item.type = objType;
            item.value = this.collectibles[objType].value;
            this.collectibleGroup.add(item);
        }

        this.plinky = new Plinky(this, 640, 50);
        this.plinky.body.setDirectControl(true);
        this.plinky.setInteractive();
        this.plinky.on('pointermove', ()=>{
        if (this.plinky.body.directControl == true) {
            this.plinky.x = this.pointer.x;
        }});
        this.plinky.on('pointerdown', ()=> {
            if (this.plinky.body.directControl == true) {
                this.plinky.body.setDirectControl(false); 
                this.ballsLeft--;
            }
        });

        this.plinky.body.setCollideWorldBounds(true);
        this.physics.add.collider(this.dividers, this.plinky);
        this.physics.add.collider(this.pinsGroup, this.plinky);
        this.physics.add.collider(this.spinnersGroup, this.plinky);
        this.physics.add.collider(this.platGroup, this.plinky);

        this.scene.launch('LevelUI', {levelKey: 'Level'});

    }


    update(){
        this.physics.world.overlap(this.plinky, this.collectibleGroup, (p, c) => {
            c.destroy(true); 
            p.score += c.value;
            this.registry.set('total_score', this.registry.total_score + c.value);
            if (c.type == 'heart') {
                this.ballsLeft++;
            }
        });
        if (this.plinky.y > 1024) {
            if (this.ballsLeft > 0){
                this.plinky.x = 640;
                this.plinky.y = 50;
                this.plinky.body.setDirectControl(true);
            }
            else {
                if (this.plinky.score >= this.targetScore) {
                    if (this.level < 4){
                        this.registry.set('level', this.level + 1);
                        //go to item selection screen
                    }
                    else {
                        this.scene.start('Victory');
                    }
                }
                else {
                    this.scene.start('GameOver');
                }
            }
        }
        
    }
}