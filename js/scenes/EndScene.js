class EndScene extends Phaser.Scene {
constructor() {
super('EndScene');
}


create() {
this.add.text(400, 200, '🎉 Parabéns!', { fontSize: '40px' }).setOrigin(0.5);
this.add.text(400, 260, 'Você concluiu o jogo!', { fontSize: '24px' }).setOrigin(0.5);


const btnRestart = this.add.text(400, 350, 'Jogar novamente', {
backgroundColor: '#2196F3',
padding: 20
}).setOrigin(0.5).setInteractive();


btnRestart.on('pointerdown', () => this.scene.start('GameScene'));
}
}