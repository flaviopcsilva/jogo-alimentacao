class BootScene extends Phaser.Scene {
constructor() {
super('BootScene');
}


preload() {
  FOODS.forEach(food => {
    this.load.image(food.id, 'assets/images/' + food.image);
  });
}



create() {
this.scene.start('GameScene');
}
}