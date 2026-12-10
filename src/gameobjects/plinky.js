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
        this.body.setBounce(0.85);
        this.body.setCircle(8);
        this.spriteSize = 32;

        // Player Variables
        this.readyToDrop = true;
        this.ballsLeft = ballCount - 1;
        this.score = 0;
        this.body.setAllowGravity(false);  

        // Score Variables

        // Input Declarations

        this.pointer;
        this.scene.time.delayedCall(1000, () => {this.pointer = this.scene.input.activePointer});
        // Particle Generation
    }


    // Lets the player move the ball with their mouse and drop it by clicking LMB.
    dropBall() {
        if (!(this.pointer)) return;
        // Ball gets affected by gravity once the player clicks, making it seem like they dropped it.
        if (this.readyToDrop && this.pointer.leftButtonDown() && (this.pointer.x > 256 && this.pointer.x < 1024 )) {
            this.body.setAllowGravity(true);
            this.readyToDrop = false;
        }
        // Sets boundaries to the player's movement.
        if (this.readyToDrop && (this.pointer.x > 256 + this.spriteSize && this.pointer.x < 1024 - this.spriteSize)) {
            this.x = this.pointer.x;
        }
    }

    reloadBall(collectedThisTurn, toughGuyOn, toughGuyUsed) {
        if (toughGuyOn && !(toughGuyUsed)) {
            this.scene.toughGuyUsed = true;
            console.log("d");
            this.scene.spikeCollider.active = false;
            this.tint = 0x24b2ff;

            this.scene.time.delayedCall(2000, () => {
                this.tint = 0xffffff;
                this.scene.spikeCollider.active = true;
            });

        } else {

            this.score += collectedThisTurn * ((this.scene.lastStandOn && this.ballsLeft == 0) ? 3 : 1);
            this.scene.collectedThisTurn = 0;

            this.body.stop().setAllowGravity(false);
            this.scene.deathZoneCollider.active = false;
            this.scene.spikeCollider.active = false;
            this.scene.time.delayedCall(1000, () => {
                if (this.ballsLeft > 0) {
                    this.ballsLeft--;
                    this.setPosition(this.pointer.x, 40);
                    this.scene.deathZoneCollider.active = true;
                    this.scene.spikeCollider.active = true;
                    this.scene.toughGuyUsed = false;
                    this.readyToDrop = true;
                } else if (this.ballsLeft <= 0) {
                    this.scene.gameOver();
                }
            });
        }
    }


    preUpdate() {
        this.dropBall();
        /*
        if (this.body.velocity.y < 0)
            console.log(this.body.velocity);
        */
        //console.log(this.ballsLeft);
    }
}