export class Spinner extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'spinner');
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.body.setAllowRotation(true);
        this.body.angularVelocity = 500;
        this.body.setCircle((this.width/2) * 1.5).setOffset(-4, -4);
        this.body.setAllowGravity(false);
        this.body.setImmovable(true);
    }

}

export class Platform extends Phaser.GameObjects.Sprite {
    constructor(scene, x, y) {
        super(scene, x, y, 'platform1');
        scene.add.existing(this);
        scene.physics.add.existing(this);
        this.body.setAllowGravity(false);
        this.body.setImmovable(true);
        this.body.pushable = false;
        this.body.setCircle(this.width / 2);
    
    }
}