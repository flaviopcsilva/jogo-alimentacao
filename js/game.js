const config = {
type: Phaser.AUTO,
width: 800,
height: 600,
parent: 'game',
scale: {
mode: Phaser.Scale.FIT,
autoCenter: Phaser.Scale.CENTER_BOTH
},
scene: [BootScene, GameScene, EndScene]
};


new Phaser.Game(config);