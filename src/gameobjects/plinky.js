export class Plinky extends Phaser.GameObjects.Sprite {


    constructor (scene, x, y, ballCount, texture, frame) {

        // Initialization
        super(scene, x, y, texture, frame);
        this.addToUpdateList();
        this.scene.add.existing(this);
        this.scene.physics.add.existing(this);
        this.setScale(2);

        // Physics
        this.body.setMaxVelocityY(1500);
        this.body.setCollideWorldBounds(true);
        this.body.setBounce(0.65);
        this.body.setCircle(8);
        this.spriteSize = 32;

        // Player Variables
        this.readyToDrop = true;
        this.ballsLeft = ballCount - 1;
        this.score = 0;
        this.buffs = ['Loaded'];
        this.debuffs = [];
        this.body.setAllowGravity(false);  

        this.applyItems();

        // Score Variables

        // Input Declarations
        this.pointer = this.scene.input.activePointer;
        
        // Particle Generation
    }


    // Lets the player move the ball with their mouse and drop it by clicking LMB.
    dropBall() {
        // Ball gets affected by gravity once the player clicks, making it seem like they dropped it.
        if (this.pointer.leftButtonDown() && (this.pointer.x > 256 && this.pointer.x < 1024 )) {
            this.body.setAllowGravity(true);
            this.readyToDrop = false;
        }
        // Sets boundaries to the player's movement.
        if (this.readyToDrop && (this.pointer.x > 256 + this.spriteSize && this.pointer.x < 1024 - this.spriteSize)) {
            this.x = this.pointer.x
        }
    }

    reloadBall() {
        if (this.y > 1024 + 32 && this.ballsLeft > 0) {
            this.ballsLeft--;
            this.body.setAllowGravity(false).setVelocity(0, 0);
            this.setPosition(this.pointer.x, 40);
            this.readyToDrop = true;
        } else if (this.y > 1024 + 32 && this.ballsLeft <= 0) {
            this.scene.gameOver();
        }

    }



    applyItems() {
        for (var b of this.buffs) {
            switch(b) {
                case 'Loaded': // Increases ball count by 2
                    this.ballsLeft += 2;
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

    preUpdate() {
        this.dropBall();
        this.reloadBall();
        /*
        if (this.body.velocity.y < 0)
            console.log(this.body.velocity);
        */
        console.log(this.ballsLeft);
    }
}


/*
this.ball = this.physics.add.sprite(600, 80, 'planet9');
        this.ball.setDisplaySize(60,60);
        var radius = this.ball.width / 2-100;
        this.ball.body.setCircle(radius);
        this.ball.body.setOffset(100, 100);
        this.ball.body.setBounce(0.85);
        this.detractors = this.add.group();
        this.physics.add.collider(obstacles, this.ball, (o,b) => { this.time.delayedCall(500, () => { 
            var ball1 = this.physics.add.sprite(o.x, o.y, 'planet9');
            ball1.setDisplaySize(50,50);
            var radius = ball1.width / 2-100;
            ball1.body.setCircle(radius);
            ball1.body.setOffset(100, 100);
            ball1.body.setBounce(1.01);
            ball1.setCollideWorldBounds(true);
            this.detractors.add(ball1);});
            o.destroy(); });
        this.physics.add.collider(obstacles, this.detractors);
        this.physics.add.collider(this.ball, this.detractors);
        this.physics.add.collider(this.detractors, this.detractors);
        */