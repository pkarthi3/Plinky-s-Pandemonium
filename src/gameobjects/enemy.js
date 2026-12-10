export class Enemy extends Phaser.GameObjects.PathFollower {
    constructor(scene, path, x, y) {

        super(scene, path, x + 20, y - 20, 'enemy');

        this.setScale(5);
        this.addToUpdateList();
        this.scene = scene;
        scene.add.existing(this);
        scene.physics.add.existing(this);
        
        this.body.allowGravity = false;
        this.body.onOverlap = true;

        this.startFollow({
            duration: speed * 300,
            repeat: -1,
            yoyo: true,
        });
    }
}