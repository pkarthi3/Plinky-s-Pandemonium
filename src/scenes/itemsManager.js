export class ItemsManager extends Phaser.Scene {

    constructor() {
        super('ItemsManager');
    }

    init(data){
        this.dddOn = data.dddOn;
        this.investmentOn = data.investmentOn;
    }
    
    preload() {
        this.load.json('jsonItemData', 'assets/items.json');
    }

    create() {

        this.registry.set('buffs', []);
        this.registry.set('debuffs', []);
        this.registry.set('buffsLeft', [0, 1, 2, 3, 4, 5, 6, 7, 8, 9]);
        this.registry.set('debuffsLeft', [0, 1, 2, 3, 4, 5, 6, 7, 8]);
        

        this.buffs = this.registry.get('buffs');
        this.debuffs = this.registry.get('debuffs');
        this.buffsLeft = this.registry.get('buffsLeft');
        this.debuffsLeft = this.registry.get('debuffsLeft');

        this.itemData = this.cache.json.get('jsonItemData');

        this.itemChoices = [];

        this.buffChoices = [];
        this.debuffChoices = [];

        this.listChoices();

        }

    listChoices() {
        for (let i = 0; i < 3; i++) {
            let buffPicker = this.buffsLeft[Math.floor(Math.random() * this.buffsLeft.length)];
            let debuffPicker = this.debuffsLeft[Math.floor(Math.random() * this.debuffsLeft.length)];


            console.log(buffPicker + "  " + debuffPicker);
            this.add.rectangle
            let itemPair = this.add.rectangle(300, 200 + 300 * i, 2000, 200, 0xFC6A74).setInteractive();
            this.add.text(100, 150 + 300 * i, this.itemData.buffs[buffPicker].name, { fill: '#ffffff' , fontSize:24})
            this.add.text(100 * 7, 150 + 300 * i, this.itemData.debuffs[debuffPicker].name, { fill: '#ffffff', fontSize:24 })
            this.add.text(100, 200 + 300 * i, this.itemData.buffs[buffPicker].description, { fill: '#ffffff', fontSize:20 })
            this.add.text(100 * 7, 200 + 300 * i, this.itemData.debuffs[debuffPicker].description, { fill: '#ffffff', fontSize: 20 })


            this.buffChoices[i] = buffPicker;
            this.debuffChoices[i] = debuffPicker;
            
            this.buffsLeft.splice(this.buffsLeft.indexOf(buffPicker), 1);
            this.debuffsLeft.splice(this.debuffsLeft.indexOf(debuffPicker), 1);

            this.itemChoices[i] = itemPair;

            console.log(this.buffsLeft + "  " + this.registry.get('debuffsLeft'));
        }
    }

    addChoice(itemSelection) {
        if (this.buffChoices[itemSelection] == undefined) return;

        this.buffs.push(this.itemData.buffs[this.buffChoices[itemSelection]].name);
        if (!(this.buffChoices[itemSelection] == 10)) this.debuffs.push(this.itemData.debuffs[this.debuffChoices[itemSelection]].name);
        
        this.buffChoices.splice(itemSelection, 1);
        this.debuffChoices.splice(itemSelection, 1);

        for (let b of this.buffChoices) {
            this.buffsLeft.push(b);
        }

        for (let d of this.debuffChoices) {
            this.debuffsLeft.push(d);
        }

        this.buffChoices = [];
        this.debuffChoices = [];

        console.log(this.debuffs);
        console.log(typeof this.buffs);
        this.scene.start(this.scene.start('TestLevel'), {LevelKey: this.levelKey + 1, buffs: this.currentBuffs, debuffs: this.currentDebuffs, buffsLeft: this.buffsLeft, debuffsLeft: this.debuffsLeft});
        this.scene.stop();
    }

    update() {
        for (let i of this.itemChoices) {
            i.once('pointerdown', () => this.addChoice(this.itemChoices.indexOf(i)));
        }
    }
}