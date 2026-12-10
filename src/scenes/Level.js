import { Plinky } from '../gameobjects/plinky.js';
import { Enemy } from '../gameobjects/enemy.js';

export class Level extends Phaser.Scene {

    constructor() {
        super('Level');
    }
    
    init() {
        this.level = this.registry.get('level');
        this.buffs = this.registry.get('buffs');
        this.debuffs = this.registry.get('debuffs');
        if (!this.buffs && !this.debuffs) {
            this.registry.set('buffs', []);
            this.registry.set('debuffs', []);
        }
    }

    preload() {
        // Tileset map preloads.
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.json('levels', 'assets/levels.json');
        this.load.tilemapTiledJSON('level1', 'assets/levels/level 1.tmj');
        this.load.tilemapTiledJSON('level2', 'assets/levels/level 2.tmj');
        this.load.tilemapTiledJSON('level3', 'assets/levels/level 3.tmj');
        this.load.tilemapTiledJSON('level4', 'assets/levels/level 4.tmj');
        this.load.tilemapTiledJSON('level5', 'assets/levels/level 5.tmj');

        // Entity sprite preloads.
        this.load.image('plinky', 'assets/entities/plinky.png');
        this.load.image('enemy', 'assets/entities/enemy.png');

        //Specific tile preloads.
        this.load.image('leftPlatform', 'assets/platforms/leftPlatform.png');
        this.load.image('centerPlatform', 'assets/platforms/centerPlatform.png');
        this.load.image('rightPlatform', 'assets/platforms/rightPlatform.png');
        this.load.image('circlePlatform', 'assets/platforms/circlePlatform.png');
        this.load.image('ulCirclePlatform', 'assets/platforms/ulCirclePlatform.png');
        this.load.image('urCirclePlatform', 'assets/platforms/urCirclePlatform.png');
        this.load.image('dlCirclePlatform', 'assets/platforms/dlCirclePlatform.png');
        this.load.image('drCirclePlatform', 'assets/platforms/drCirclePlatform.png');

        this.load.image('gold', 'assets/collectibles/gold.png');
        this.load.image('platinum', 'assets/collectibles/platinum.png');
        this.load.image('diamond', 'assets/collectibles/diamond.png');
        this.load.image('emerald', 'assets/collectibles/emerald.png');
        this.load.image('bigGold', 'assets/collectibles/goldBig.png');
        this.load.image('bigPlatinum', 'assets/collectibles/platinumBig.png');
        this.load.image('bigDiamond', 'assets/collectibles/diamondBig.png');
        this.load.image('heart', 'assets/collectibles/heart.png')

        // Audio preloads.
        
    }

    create() {
        // Setting world physics.
        this.lastTime = 0;
        this.physics.world.TILE_BIAS = 32;
        this.physics.world.setBounds(256, 0, 768, 1024 + 128);

        this.levels = this.cache.json.get('levels');


        // Creating map.
        this.map = this.add.tilemap(this.levels[this.level - 1].levelmap);
        var tileset = this.map.addTilesetImage('resized_tp', 'tilemap');
        this.map.createLayer("Background", tileset, 32 * 8, 0).setTint(0x2b2b2b);


        // Registry Variables
        this.buffs = this.registry.get('buffs');
        this.debuffs = this.registry.get('debuffs');

    
        // Adding UI.
        this.scene.launch('LevelUI', {levelKey: 'Level'});

        // Adding player.
        this.player = new Plinky(this, 430, 40, this.levels[this.level - 1].balls, 'plinky');
        this.playerGroup = this.add.group("playerGroup").add(this.player);
        this.collectedThisTurn = 0;
        this.scoreThreshold = this.levels[this.level - 1].targetScore;


        // Item variables.
        this.doubleTimeOn = false;
        this.doubleTimeActive = false;
        this.magnetizeOn = false;
        this.luckyLandingsOn = false;
        this.toughGuyOn = false;
        this.toughGuyUsed = false;
        this.dddOn = false;
        this.lastStandOn = false;
        this.secondChanceOn = false;

        this.heartBreakerOn = false;

        // Adding score walls.
        this.scoreWallLayer = this.map.createLayer("ScoringWalls", tileset, 32 * 8, 0);
        this.scoreWallLayer.setCollisionBetween(0, 1444);


        // Adding angled platforms.
        this.angledPlatformGroup = this.add.group("angledPlatformGroup");
        let angledPlatforms = this.map.getObjectLayer("AngledPlatforms");
        if (angledPlatforms) { 
            for (var aP of angledPlatforms.objects) {
                let newAP = this.physics.add.staticSprite(aP.x + 32 * 8, aP.y, aP.name);
                newAP.body.setCircle(16);
                newAP.body.setOffset(aP.direction == 'left' ? newAP.width/2 + 16 : newAP.width/2 - 16, newAP.height/2 - 16);
                newAP.setScale(2);
                newAP.setAngle(aP.rotation);
                this.angledPlatformGroup.add(newAP);
            }
        }
            
        // Adding circle platforms.
        this.circlePlatformGroup = this.add.group("circlePlatformGroup");
        let circlePlatforms = this.map.getObjectLayer("CirclePlatforms");
        if (circlePlatforms) { 
            for (var c of circlePlatforms.objects) {
                let newC = this.physics.add.staticSprite(c.x + 32 * 8, c.y, c.name);
                if (c.name == 'circlePlatform') {
                    newC.body.setCircle(16);
                    newC.body.setOffset(newC.width/2 - 16, newC.height/2 - 16);
                } else if (c.name == 'ulCirclePlatform') {
                    newC.body.setCircle(32);
                    newC.body.setOffset(newC.width/2 - 16, newC.height/2 - 16);    
                }
                newC.setScale(2);
                this.circlePlatformGroup.add(newC);
            }
        }
        
        this.enemyGroup = this.add.group("enemyGroup");
        let enemies = this.map.getObjectLayer("Enemies");
        if (enemies) {
            for (var e of enemies.objects) {
                let path = this.add.path(e.x + 32 * 8, e.y);
                switch (e.name) {
                    case 'verticalEnemy':
                        path.lineTo(e.x + 32 * 8, e.y + e.properties[0].value * 32)
                        let newE = new Enemy(this, path, e.x + 32 * 8, e.y);
                        this.enemyGroup.add(newE);
                        break;
                    case 'horizontalEnemy':
                        path.lineTo(e.x + 32 * 8  + e.properties[0].value * 32, e.y)
                        let newF = new Enemy(this, path, e.x + 32 * 8, e.y);
                        this.enemyGroup.add(newF);

                }
            }
        }

        // Adding Spike Hazards.
        this.spikeLayer = this.map.createLayer("Spikes", tileset, 32 * 8, 0).setTint(0x003bb3);
        this.spikeLayer.setCollisionBetween(0, 1920);

        // Adding Deathzone.
        this.deathZone = this.physics.add.staticSprite(768, 1024 + 128, null).setVisible(false);
        this.deathZone.setSize(1024, 128);

        this.add.text(256, 1000, " 1.25x     1.5x    2x    1.5x   1.25x", {fontSize: 32});


        // Adding collectibles.
        this.collectibleGroup = this.add.group("collectibleGroup");
        let collectibles = this.map.getObjectLayer("Collectibles");
        if (collectibles) { 
            for (var c of collectibles.objects) {
                let newC = this.physics.add.sprite(c.x + 32 * 8, c.y, c.name);
                newC.body.setAllowGravity(false);
                newC.body.setCircle(8);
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
                        if (this.heartBreakerOn) break;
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
        this.physics.add.collider(this.playerGroup, this.scoreWallLayer);

        this.physics.add.collider(this.playerGroup, this.collectibleGroup, (e, c) => {
            if (c.value) this.collectedThisTurn += this.doubleTimeActive ? c.value * 2 : c.value;
            else if (c.heart) e.ballCount += 1;
            c.destroy()
        }).overlapOnly = true;

        this.spikeCollider = this.physics.add.collider(this.playerGroup, this.spikeLayer, () => {this.player.reloadBall(this.collectedThisTurn, this.toughGuyOn, this.toughGuyUsed)});
        this.deathZoneCollider = this.physics.add.collider(this.playerGroup, this.deathZone, () => {this.checkBonusFactor(); this.player.reloadBall(this.collectedThisTurn, false, true)});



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
                case 'Magnetize': // Ball attracts collectibles for easier pickup
                    this.magnetHitbox = this.physics.add.sprite(0, 0, null, 0).setVisible(false);
                    this.magnetHitbox.body.setAllowGravity(false);
                    this.magnetHitbox.body.setCircle(64);

                    this.physics.add.collider(this.magnetHitbox, this.collectibleGroup, (m, c) => {
                        this.physics.moveToObject(c, this.player, 1000);
                    }).overlapOnly = true;
                    this.magnetizeOn = true;
                    break;

                case 'Double Time': // Periodically, the collectible points will change in a state that grants 2x their value when collected. 
                    this.doubleTimeOn = true;
                    break;

                case 'Tough Guy': // Balls will withstand one hit from a hazard and gain invincibility frames.
                    this.toughGuyOn = true;
                    break;

                case 'Lucky Landings': // Bonus points from holes will be doubled.
                    this.luckyLandingsOn = true;
                    break;

                case 'Second Chance': // If a player fails a level, they will be given a second chance. Lasts only once.
                    this.secondChanceOn = true;
                    break;

                case 'Don\'t Deal with the Devil': // Negates the paired debuff.
                    this.dddOn = true;
                    break;

                case 'Last Stand': // Your last ball will gain 3x points.
                    this.lastStandOn = true;
                    break;

                case 'Lightweight': // Gravity is lowered.
                    this.player.body.setGravityY(this.player.gravity.y -= 200);

                
                case 'ALL IN': // 10% chance to immediately win the next level.
                    break;
            }
        }

        for (var d of this.debuffs) {
            switch(d) {
                case 'Deprecate': // Points will lose their value over time. Resets every ball drop.
                this.deprecateOn = true;
                    break;

                case 'Economic Crisis': // The points threshold will raised.
                    this.scoreThreshold *= 1.4;
                    break;

                case 'Broke': // -1 Ball.
                    this.player.ballsLeft -= 1;
                    break;

                case 'ERROR 404: NOT FOUND': // Hides the HUD.
                    break;

                case 'Skill Check': // Adds in two bonus holes that give 0x multipliers to the edges
                    this.extraScoreWallLayer = this.map.createLayer("ExtraScoreWalls", tileset, 32 * 8, 0);
                    this.extraScoreWallLayer.setCollisionBetween(0, 1444);
                    this.physics.add.collider(this.playerGroup, this.scoreWallLayer);
                    break;

                case 'tiny ball': // Shrinks the ball size.
                    this.player.setScale(1);
                    break;

                case 'Heart Breaker': // Hearts will no longer spawn in.
                this.heartBreakerOn = true;
                    break;

                case 'Heavyweight': // Gravity is increased.
                    this.player.body.setGravityY(this.player.gravity.y += 100);
                    break;

                case 'Death\'s Deal': // 50/50 chance to crash the game.
                    let n = 1 / (Math.floor(Math.random() * 10) > 4) ? 1 : 0;
                    break;

            }
        }
    }


    activateItems() {
        if (this.magnetizeOn) {
            this.magnetHitbox.setPosition(this.player.x - 48, this.player.y - 48);
        }
        if (this.doubleTimeOn){
            if (this.doubleTimeActive) this.time.delayedCall(3000, () => {this.doubleTimeActive = false;});
            else this.time.delayedCall(5000, () => {this.doubleTimeActive = true;});
            
        }
    } 

    checkBonusFactor() {
        if (256 <= this.player.x && this.player.x <= 5 * 32 + 256 || 1024 - 5 * 32 <= this.player.x && this.player.x <= 1024) {
            this.collectedThisTurn = Math.round(1.25 * this.collectedThisTurn * (this.luckyLandingsOn ? 2 : 1));
        } else if (this.player.x >= 6 * 32 + 256 && this.player.x <= 10 * 32 + 256 ||  1024 - 6 * 32 <= this.player.x && this.player.x <= 1024 - 10 * 32) {
            this.collectedThisTurn = Math.round(1.5 * this.collectedThisTurn * (this.luckyLandingsOn ? 2 : 1));
        } else if (this.player.x >= 11 * 32 + 256 && this.player.x <= 13 * 32 + 256) {
            this.collectedThisTurn = Math.round(2 * this.collectedThisTurn * (this.luckyLandingsOn ? 2 : 1));
        }
    }

    gameOver() {
        this.player.destroy();
        if (this.player.score < this.scoreThreshold) {
            if (this.secondChanceOn) {
                let index = this.buffs.indexOf('Second Chance');
                console.log("fe" + index);
                if (index > - 1) {
                console.log(this.buffs);
                this.buffs.splice(index, 1);
                console.log(this.buffs);
                this.secondChanceOn = false;
                }
                this.scene.stop();
                this.scene.start();
            }

            this.scene.stop();
        } else {
            this.scene.stop();
            this.scene.start('ItemsManager', {dddOn: this.dddOn});
        }
    }

    update() {
        this.activateItems();
        console.log(this.player.score);
        //console.log(this.doubleTimeActive);
    }

}

