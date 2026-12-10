export class Victory extends Phaser.Scene {
    constructor(){
        super('Victory');
    }
    preload(){
        this.load.image('navigationBG', 'assets/navigation.png');
    }
    create(){
        this.add.image(640, 512, 'navigationBG');
        this.add.text(550, 100, "You Won!", {fontSize: 48});
        this.add.text(300, 300, "Total score: " + this.registry.get('total_score'), {fontSize: 30});
        this.add.text(175, 900, 'To Menu', {fontSize: 48});
        this.add.text(825, 900, 'Play Again', {fontSize: 48});
        this.registry.reset();
        this.button1 = this.add.rectangle(285, 950, 425, 200, 0xffffff);
        this.button2 = this.add.rectangle(975, 950, 450, 200, 0xffffff);
        this.button1.setAlpha(0.1);
        this.button2.setAlpha(0.1);
        this.button1.setInteractive();
        this.button2.setInteractive();
        this.button1.on('pointerover', () => {
            this.tweens.add({
                targets: this.button1,
                alpha: 0.3,
                duration: 500
            });
        });
        this.button1.on('pointerout', () => {
            this.tweens.add({
                targets: this.button1,
                alpha: 0.1,
                duration: 500
            });
        });
        this.button2.on('pointerover', () => {
            this.tweens.add({
                targets: this.button2,
                alpha: 0.3,
                duration: 500
            });
        });
        this.button2.on('pointerout', () => {
            this.tweens.add({
                targets: this.button2,
                alpha: 0.1,
                duration: 500
            });
        });

        this.button1.on('pointerdown', () => {
            this.scene.start('Menu');
            this.scene.stop();
        });
        this.button2.on('pointerdown', () => {
            this.scene.start('Level');
            this.scene.stop();
        });
    }
    update(){}
}

export class GameOver extends Phaser.Scene {
    constructor(){
        super('GameOver');
    }
    preload(){
        this.load.image('navigationBG', 'assets/navigation.png');
    }
    create(){
        this.add.image(640, 512, 'navigationBG');
        this.add.text(525, 100, "Game Over.", {fontSize: 48});
        this.add.text(300, 300, "Total score: " + this.registry.get('total_score'), {fontSize: 30});
        this.add.text(300, 500, "Highest level reached: " + this.registry.get('level'), {fontSize: 30});
        this.registry.reset();
                this.button1 = this.add.rectangle(285, 950, 425, 200, 0xffffff);
        this.button2 = this.add.rectangle(975, 950, 450, 200, 0xffffff);
        this.button1.setAlpha(0.1);
        this.button2.setAlpha(0.1);
        this.add.text(175, 900, 'To Menu', {fontSize: 48});
        this.add.text(825, 900, 'Play Again', {fontSize: 48});
        this.button1.setInteractive();
        this.button2.setInteractive();
        this.button1.on('pointerover', () => {
            this.tweens.add({
                targets: this.button1,
                alpha: 0.3,
                duration: 500
            });
        });
        this.button1.on('pointerout', () => {
            this.tweens.add({
                targets: this.button1,
                alpha: 0.1,
                duration: 500
            });
        });
        this.button2.on('pointerover', () => {
            this.tweens.add({
                targets: this.button2,
                alpha: 0.3,
                duration: 500
            });
        });
        this.button2.on('pointerout', () => {
            this.tweens.add({
                targets: this.button2,
                alpha: 0.1,
                duration: 500
            });
        });

        this.button1.on('pointerdown', () => {
            this.scene.start('Menu');
            this.scene.stop();
        });
        this.button2.on('pointerdown', () => {
            this.scene.start('Level');
            this.scene.stop();
        });
    }
    update(){}
}