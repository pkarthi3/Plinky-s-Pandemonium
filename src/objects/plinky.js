export class Plinky extends Phaser.GameObjects.Sprite {
    constructor (scene, x, y){
        super(scene, x, y, 'plinky');
    this.setScale(2);
    let radius = this.width / 2;
    scene.add.existing(this);
    scene.physics.add.existing(this);
    this.body.setCircle(radius);
    this.body.setBounce(0.85);
    this.score = 0;
    }

    preUpdate() {

    }
}