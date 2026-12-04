import { Plinky } from '../gameobjects/plinky.js';

export class TestLevel extends Phaser.Scene {

    constructor() {
        super('TestLevel');
    }
    
    preload() {
        // Tileset map preloads.
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.tilemapTiledJSON('levelMap', 'assets/testLevel.tmj');

        // Entity sprite preloads.
        this.load.image('plinky', 'assets/entities/plinky.png');

        //Specific tile preloads.
        this.load.image('leftPlatform', 'assets/platforms/leftPlatform.png');
        this.load.image('centerPlatform', 'assets/platforms/centerPlatform.png');
        this.load.image('rightPlatform', 'assets/platforms/rightPlatform.png');
        // Audio preloads.

    }

    create() {
        // Setting world physics.
        this.lastTime = 0;
        this.physics.world.TILE_BIAS = 32;
        this.physics.world.setBounds(256, 0, 768, 1024)

        // Creating map.
        this.map = this.add.tilemap('levelMap');
        var tileset = this.map.addTilesetImage('resized_tp', 'tilemap');
        this.map.createLayer("Sky", tileset, 0, 0);

        // Adding player.
        this.player = new Plinky(this, 430, 40, 'plinky');

        // Adding angled platforms.
        this.platformGroup = this.add.group("platformGroup");
        let angledPlatforms = this.map.getObjectLayer("AngledPlatforms");
        if (angledPlatforms) { 
            for (var aP of angledPlatforms.objects) {

                
                let newAP = this.physics.add.staticSprite(aP.x, aP.y, aP.name);
                newAP.body.setCircle(20);
                newAP.body.setOffset(newAP.width/2 - 16, newAP.height/2 - 16);
                newAP.setScale(2);
                newAP.setAngle(aP.rotation);
                this.platformGroup.add(newAP);
            }
            
        }

        // Adding colliders.
        this.physics.add.collider(this.player, this.platformGroup, (e, p) => { //Needs Tweaking
            let lastVelocity = e.body.velocity.y
            console.log("hit" + lastVelocity);

            this.physics.world.singleStep()
            console.log("stunt" + e.body.velocity.y);
            if (e.body.velocity.y > 0) {e.body.setVelocityY(- lastVelocity / 1.25);}
            
        });
    }
}

