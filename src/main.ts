// Import only the Kontra modules you need
// This is the power of module bundlers - tree shaking!
import { init, GameLoop } from 'kontra';
import { Player } from './Player';
import { Obstacle } from './Obstacle';

// Initialize Kontra
const { canvas, context } = init('game');

// Set canvas size
canvas.width = 800;
canvas.height = 600;

// Define keyboard state interface
interface KeyState {
  [key: string]: boolean;
}

// Create player instance using OOP
const player = new Player(100, 100, canvas.width, canvas.height);

// Create obstacle instances using OOP
const obstacles: Obstacle[] = [];
const OBSTACLE_COUNT = 5;

for (let i = 0; i < OBSTACLE_COUNT; i++) {
  obstacles.push(Obstacle.createRandom(canvas.width, canvas.height));
}

// Keyboard controls
const keys: KeyState = {};

window.addEventListener('keydown', (e: KeyboardEvent) => {
  keys[e.code] = true;
  
  // Change player color on spacebar
  if (e.code === 'Space') {
    player.changeColor();
  }
});

window.addEventListener('keyup', (e: KeyboardEvent) => {
  keys[e.code] = false;
});

// Game loop
const loop = GameLoop({
  update() {
    // Reset player velocity
    player.stopHorizontal();
    player.stopVertical();
    
    // Update player velocity based on keyboard input
    if (keys['ArrowLeft']) player.moveLeft();
    if (keys['ArrowRight']) player.moveRight();
    if (keys['ArrowUp']) player.moveUp();
    if (keys['ArrowDown']) player.moveDown();
    
    // Update all game objects
    player.update();
    obstacles.forEach(obstacle => obstacle.update());
  },
  
  render() {
    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Render all game objects
    player.render();
    obstacles.forEach(obstacle => obstacle.render());
    
    // Draw player position info
    const position = player.getPosition();
    context.fillStyle = '#2c3e50';
    context.font = '20px Arial';
    context.fillText(
      `Player Position: (${Math.floor(position.x)}, ${Math.floor(position.y)})`, 
      10, 
      30
    );
  }
});

// Start the game
loop.start();

console.log('🎮 Game started! Module bundler is working correctly.');
console.log('📦 Kontra modules imported: init, GameLoop');
console.log('✨ TypeScript compilation successful!');
console.log('🏗️ OOP Architecture: Player and Obstacle classes');
