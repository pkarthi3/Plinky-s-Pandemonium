export class Start extends Phaser.Scene {

    constructor() {
        super('Start');
    }

    preload() {
        this.load.image('background', 'assets/space.png');
        for (var i = 0; i < 10; ++i)
        {
            this.load.image(`planet${i}`, `assets/planet0${i}.png`);
        }
    }

    create() {
        this.background = this.add.tileSprite(640, 360, 1280, 720, 'background');
        var obstacles = this.add.group();
        for (var i = 0; i < 10; ++i)
        {
            for (var j = 0; j < 5; ++j)
            {
                var sprite = this.physics.add.staticSprite(i*125 + Phaser.Math.Between(50, 100), j*110 + Phaser.Math.Between(50,125) + 50, 'planet' + Phaser.Math.Between(0,8));
                sprite.setDisplaySize(50, 50);
                var radius = sprite.displayWidth/2 - 5;
                sprite.body.setCircle(radius);
                sprite.body.setOffset(sprite.width/2 - radius, sprite.height/2 - radius);
                sprite.setBounce(1);
                obstacles.add(sprite);
            }
        }
        this.pointer = this.input.activePointer;
        this.ball = this.physics.add.sprite(600, 80, 'planet9');
        this.ball.setDisplaySize(60,60);
        var radius = this.ball.width / 2-100;
        this.ball.body.setCircle(radius);
        this.ball.body.setOffset(100, 100);
        this.ball.body.setBounce(1);
        this.ball.setDirectControl(true);
        this.ball.setInteractive();
        this.ball.on('pointermove', ()=>{
            if (this.ball.body.directControl == true) {
                this.ball.x = this.pointer.x;
            }});
        this.ball.on('pointerdown', ()=> {this.ball.setDirectControl(false)});
        this.detractors = this.add.group();
        /*this.physics.add.collider(obstacles, this.ball, (o,b) => { this.time.delayedCall(500, () => { 
            var ball1 = this.physics.add.sprite(o.x, o.y, 'planet9');
            ball1.setDisplaySize(50,50);
            var radius = ball1.width / 2-100;
            ball1.body.setCircle(radius);
            ball1.body.setOffset(100, 100);
            ball1.body.setBounce(1.01);
            ball1.setCollideWorldBounds(true);
            this.detractors.add(ball1);});
            o.destroy(); }); */
        this.physics.add.collider(obstacles, this.ball);
        this.physics.add.collider(obstacles, this.detractors);
        this.physics.add.collider(this.ball, this.detractors);
        this.physics.add.collider(this.detractors, this.detractors);

    }

    update() {
        this.background.tilePositionX += 2;
        if (this.ball.y > 700) {this.ball.y = 50; this.ball.x += Phaser.Math.Between(-50,50); this.ball.body.velocity.y = 0; this.ball.body.velocity.x = 0; this.ball.setDirectControl(true);}
        if (this.ball.y < 0) this.ball.body.velocity.y = Math.abs(this.ball.body.velocity.y);
        if (this.ball.x < 0) this.ball.body.velocity.x = Math.abs(this.ball.body.velocity.x);
        if (this.ball.x > 1200) this.ball.body.velocity.x = -Math.abs(this.ball.body.velocity.x);
    }
    
}
