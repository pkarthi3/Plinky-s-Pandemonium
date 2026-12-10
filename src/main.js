import { Start } from './scenes/Start.js';
import { Level } from './levels/BaseLevel.js';
import { LevelUI } from './levels/levelUI.js';
import { Menu } from './Menu.js';
import { Victory, GameOver } from './Endings.js';

const config = {
    type: Phaser.AUTO,
    title: 'Overlord Rising',
    description: '',
    parent: 'game-container',
    width: 1280,
    height: 1024,
    backgroundColor: '#000000',
    pixelArt: true,
    scene: [
        Menu, Level, LevelUI, Victory, GameOver
    ],
    physics: {
        default: 'arcade',
        arcade: {
             gravity: {
              x: 0,
              y: 980           
          },
          debug: true
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}

new Phaser.Game(config);
            