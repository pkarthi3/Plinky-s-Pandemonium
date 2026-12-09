import { Plinky } from '../gameobjects/plinky.js';

export class TestLevel extends Phaser.Scene {

    constructor() {
        super('TestLevel');
    }
    
    preload() {
        // Tileset map preloads.
        this.load.image('tilemap', 'assets/resized_tp.png');
        this.load.tilemapTiledJSON('levelMap', 'assets/levels/testLevel.tmj');

        // Entity sprite preloads.
        this.load.image('plinky', 'assets/entities/plinky.png');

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

        // Audio preloads.

    }

    create() {
        // Setting world physics.
        this.lastTime = 0;
        this.physics.world.TILE_BIAS = 32;
        this.physics.world.setBounds(256, 0, 768, 1024 + 128);

        // Creating map.
        this.map = this.add.tilemap('levelMap');
        var tileset = this.map.addTilesetImage('resized_tp', 'tilemap');
        this.map.createLayer("Background", tileset, 32 * 8, 0).setTint(0x2b2b2b);

        // Adding UI.
        this.scene.launch('LevelUI', {level: 'testLevel'});

        // Adding player.
        this.player = new Plinky(this, 430, 40, 5, 'plinky', 0);
        this.playerGroup = this.add.group("circlePlatformGroup").add(this.player);

        // Item list variables.
        this.buffs = ['Loaded', /*'Rubber Ball',*/ /*'Magnetize'*/, 'Double Time'];
        this.debuffs = [];

        // Item variables.
        this.doubleTimeOn = false;
        this.doubleTimeActive = false;
        this.magnetizeOn = false;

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
        
        // Adding Spike Hazards.
        this.spikeLayer = this.map.createLayer("Spikes", tileset, 32 * 8, 0).setTint(0x003bb3);
        this.spikeLayer.setCollisionBetween(0, 1920);

        // Adding Deathzone.
        this.deathZone = this.physics.add.staticSprite(768, 1024 + 128, null).setVisible(false);
        this.deathZone.setSize(1024, 128);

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
            if (c.value) e.score += this.doubleTimeActive ? c.value * 2 : c.value;
            else if (c.heart) e.ballCount += 1;
            c.destroy()
        }).overlapOnly = true;

        this.deathZoneCollider = this.physics.add.collider(this.playerGroup, this.spikeLayer, () => {this.player.reloadBall()});
        this.spikeCollider = this.physics.add.collider(this.playerGroup, this.deathZone, () => {this.player.reloadBall()});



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

                case 'Tough Guy': // The ball will withstand one hit from a hazard and gain invincibility frames.
                    this.doubleTimeOn = true;
                    break;

                case 'Mitosis': // Collecting enough points will split the ball into two.
                    this.doubleTimeOn = true;
                    break;

                case 'Comet': // Gain a bonus ball where you become giant and destroy any path in the way.
                    this.doubleTimeOn = true;
                    break;

                case 'Lucky Landings': // Bonus points from holes will be doubled.
                    break;
                case 'Explosive Bag': // If a ball earns enough points, it will explode, collecting nearby collectibles and destroying any obstacles. The ball will survive.
                    break;
                case 'Second Chances': // If a player fails a level, they will be given a second chance. Lasts only once.
                    break;
                case 'Don\'t Deal with the Devil': // Negates the paired debuff.
                    break;
                case 'Last Stand': // Your last ball will gain 3x points.
                    break;
                case 'Lightweight': // Gravity is lowered.
                    break;
                case 'Investment': // Does nothing, but gives you two random buffs if you clear the next level.
                    break;
            }
        }
        for (var d in this.debuffs) {
            switch(d) {
                case 'Deprecate': // Points will lose their value over time. Resets every ball drop.
                    break;
                case 'Economic Crisis': // The points threshold will raised.
                    break;
                case 'Broke': // -1 Ball.
                    break;
                case 'Programming Error': // Hides the HUD.
                    break;
                case 'Immortal Snail': // One new enemy spawns. This enemy will slowly follow the ball each time it drops and stays in position until the next one is dropped.
                    break;
                case 'Skill Check': // Removes the bonus pits with the lowest scores.
                    break;
                case 'Tiny Ball': // Shrinks the ball size.
                    break;
                case 'Heart Breaker': // Hearts will no longer spawn in.
                    break;
                case 'Nuh-uh': // Disables a random buff each level.
                    break;
                case 'Stalemate': // Every ball that gets dropped has their bounciness decreased.
                    break;
                case 'Rotten Egg': // A random ball will lower the score instead of raising it.
                    break;
                case 'Blind Shots': // For the first half of the shots, the map will be covered by darkness.
                    break;
                case 'Heavyweight': // Gravity is increased.
                    break;
                case 'Monster Rampage': // More monsters will spawn each level.
                    break;
                case 'Death\'s Deal': // 50/50 chance to crash the game.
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

    gameOver() {
        this.player.destroy();
        console.log('lmao loser');
    }

    update() {
        this.activateItems();
        //console.log(this.doubleTimeActive);
    }

}

