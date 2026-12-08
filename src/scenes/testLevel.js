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
        this.load.image('circlePlatform', 'assets/platforms/circlePlatform.png');

        this.load.image('gold', 'assets/collectibles/gold.png');
        this.load.image('platinum', 'assets/collectibles/platinum.png');
        this.load.image('diamond', 'assets/collectibles/diamond.png');
        this.load.image('emerald', 'assets/collectibles/emerald.png');

        // Audio preloads.

    }

    create() {
        // Setting world physics.
        this.lastTime = 0;
        this.physics.world.TILE_BIAS = 32;
        this.physics.world.setBounds(256, 0, 768, 1024 + 128)

        // Creating map.
        this.map = this.add.tilemap('levelMap');
        var tileset = this.map.addTilesetImage('resized_tp', 'tilemap');
        this.map.createLayer("Sky", tileset, 0, 0);

        // Adding UI.
        this.scene.launch('LevelUI', {level: 'testLevel'});

        // Adding player.
        this.player = new Plinky(this, 430, 40, 5, 'plinky', 0);
        this.playerGroup = this.add.group("circlePlatformGroup").add(this.player);

        // Item list variables.
        this.buffs = ['Loaded', 'Rubber Ball', 'Greedy Hands'];
        this.debuffs = [];

        // Item variables.
        this.doubleTimeOn = false;
        this.greedyHandsOn = false;

        // Adding angled platforms.
        this.angledPlatformGroup = this.add.group("angledPlatformGroup");
        let angledPlatforms = this.map.getObjectLayer("AngledPlatforms");
        if (angledPlatforms) { 
            for (var aP of angledPlatforms.objects) {
                let newAP = this.physics.add.staticSprite(aP.x, aP.y, aP.name);
                newAP.body.setCircle(20);
                newAP.body.setOffset(newAP.width/2 - 16, newAP.height/2 - 16);
                newAP.setScale(2);
                newAP.setAngle(aP.rotation);
                this.angledPlatformGroup.add(newAP);
            }
        }
            
        // Adding circle platforms.
        this.circlePlatformGroup = this.add.group("circlePlatformGroup");
        let circlePlatforms = this.map.getObjectLayer("CirclePlatforms");
        if (circlePlatforms) { 
            for (var cP of circlePlatforms.objects) {
                let newCP = this.physics.add.staticSprite(cP.x, cP.y, cP.name);
                newCP.body.setCircle(16);
                newCP.body.setOffset(newCP.width/2 - 16, newCP.height/2 - 16);
                newCP.setScale(2);
                this.circlePlatformGroup.add(newCP);
            }
        }

        // Adding collectibles.
        this.collectibleGroup = this.add.group("collectibleGroup");
        let collectibles = this.map.getObjectLayer("Collectibles");
        if (collectibles) { 
            for (var c of collectibles.objects) {
                let newC = this.physics.add.staticSprite(c.x, c.y, c.name);
                newC.body.setCircle(8);
                //newC.body.setOffset(newC.width/2 - 16, newC.height/2 - 16);
                newC.setScale(2);
                newC.tint = 0x24b2ff

                switch (c.name) {
                    case 'gold':
                        newC.value = 10;
                        break;
                    case 'platinum':
                        newC.value = 25;
                        break;
                    case 'diamond':
                        newC.value = 50;
                        break;
                    case 'bigGold':
                        newC.value = 100;
                        break;
                    case 'bigPlatinum':
                        newC.value = 250;
                        break;
                    case 'bigDiamond':
                        newC.value = 500;
                        break;
                    case 'emerald':
                        newC.value = 1000;
                        break;
                    case 'heart':
                        newC.heart = true;
                        break;
                    default:
                        break;
                }

                this.collectibleGroup.add(newC);
            }
        }
        
        // Adding colliders.
        this.physics.add.collider(this.playerGroup, this.angledPlatformGroup, (e, p) => { //Needs Tweaking
            let lastVelocity = e.body.velocity.y
            console.log("hit" + lastVelocity);

            this.physics.world.singleStep()
            console.log("stunt" + e.body.velocity.y);
            if (e.body.velocity.y > 0) {e.body.setVelocityY(-lastVelocity / 1.25);}
        });

        this.physics.add.collider(this.playerGroup, this.circlePlatformGroup);

        this.physics.add.collider(this.playerGroup, this.collectibleGroup, (e, c) => {
            if (c.value) e.score += c.value;
            else if (c.heart) e.ballCount += 1;
            c.destroy()
        }).overlapOnly = true;

    // Activates Items
    this.applyItems();
    }


    applyItems() {
        for (var b of this.buffs) {
            switch(b) {
                case 'Loaded': // Increases ball count by 2
                    this.player.ballsLeft += 2;
                    break;
                case 'Rubber Ball': // Increase the ball's bounciness
                    this.player.body.setBounce(0.85);
                    break;
                case 'Greedy Hands': // Ball pickup size becomes bigger (not hitbox size)
                    this.greedHitbox = this.add.sprite(0, 0, 'plinky', 0).body.setCircle(16);
                    
                    this.greedyHandsOn = true;
                    break;
                case 'Double Time': // Periodically, the collectible points will change in a state that grants 2x their value when collected. 
                    this.doubleTimeOn = true;
                    break;
                default:
                    break;
            }
        }
        for (var d in this.debuffs) {
            switch(d) {
                case 'gege':
                    break;
                default:
                    break;
            }
        }
    }


    activateItems() {
        if (this.greedyHandsOn) {
            this.greedHitbox.setPosition(this.player.x, this.player.y);
        }
        if (this.doubleTimeOn){

        }
    }

    gameOver() {
        this.player.destroy();
        console.log('lmao loser');
    }

    update() {
        this.activateItems();
    }

}

