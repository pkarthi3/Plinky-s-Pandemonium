export class Menu extends Phaser.Scene {
    constructor(){
        super('Menu');
    }
    preload(){
        this.load.image('menu_screen', 'assets/menu screen.png');
    }
    create(){
        this.add.image(640, 512, 'menu_screen');
        this.add.text(350, 175, 'Plinky\'s Pandemonium', {fontSize: 48});
        this.add.text(560, 900, 'Play!', {fontSize: 48});
        this.playButton = this.add.rectangle(620, 950, 750, 200, 0xffffff);
        this.playButton.alpha = 0.1;
        this.playButton.setInteractive();
        this.registry.set('level', 1);
        this.playButton.on('pointerover', () => {
            this.tweens.add({
                targets: this.playButton,
                alpha: 0.3,
                duration: 500
            });
        });
        this.playButton.on('pointerout', () => {
            this.tweens.add({
                targets: this.playButton,
                alpha: 0.1,
                duration: 500
            });
        });
        this.playButton.on('pointerdown', () => {
            this.scene.start('Level');
            this.scene.stop();
        })

    }
    update(){}
}