class GameScene extends Phaser.Scene {
constructor() {
super('GameScene');
this.round = 0;
}


create() {
this.showRound();
}


showRound() {
if (this.round >= 10) {
this.scene.start('EndScene');
return;
}


const food = FOODS[this.round % FOODS.length];


this.children.removeAll();


this.add.text(400, 50, 'Esse alimento é saudável?', { fontSize: '28px' }).setOrigin(0.5);


this.add.image(400, 200, food.id).setScale(0.5);


const btnPode = this.add.text(250, 350, 'PODE', {
backgroundColor: '#4CAF50',
padding: 20
}).setInteractive();


const btnNaoPode = this.add.text(550, 350, 'NÃO PODE', {
backgroundColor: '#F44336',
padding: 20
}).setInteractive();


btnPode.on('pointerdown', () => this.checkAnswer(true, food));
btnNaoPode.on('pointerdown', () => this.checkAnswer(false, food));
}


checkAnswer(answer, food) {
const correct = answer === food.canEat;


this.add.text(400, 450, food.message, {
fontSize: '22px',
color: correct ? '#2E7D32' : '#C62828'
}).setOrigin(0.5);


this.round++;


this.time.delayedCall(2000, () => this.showRound());
}
}