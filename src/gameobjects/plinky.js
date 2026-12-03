export class Plinky extends Phaser.GameObjects.Sprite {


    constructor (scene, x, y, texture, frame) {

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
        this.body.setCircle(3);

        // Player Variables
        this.readyToDrop = false;
        this.ballsLeft = 0;
        this.score = 0;
        this.buffs = [];

        // Score Variables

        // Input Declarations

        // Particle Generation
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