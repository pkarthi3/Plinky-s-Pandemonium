import { Level } from './scenes/Level.js';
import { LevelUI } from './scenes/levelUI.js';
import { ItemsManager } from './scenes/itemsManager.js';
import { Menu } from './scenes/menu.js';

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
        Menu, ItemsManager, Level, LevelUI
    ],
    physics: {
        default: 'arcade',
        arcade: {
             gravity: {
              x: 0,
              y: 800          
          },
          debug: false
        }
    },
    scale: {
        mode: Phaser.Scale.FIT,
        autoCenter: Phaser.Scale.CENTER_BOTH
    },
}

new Phaser.Game(config);
            