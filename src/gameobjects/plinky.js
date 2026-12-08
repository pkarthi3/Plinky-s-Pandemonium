export class Plinky extends Phaser.GameObjects.Sprite {

    constructor (scene, x, y, ballCount, texture, frame, buffs, debuffs) {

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
        this.buffs = buffs;
        this.debuffs = debuffs;
        this.body.setAllowGravity(false);  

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