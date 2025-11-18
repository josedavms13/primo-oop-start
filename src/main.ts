// Import only the Kontra modules you need
// This is the power of module bundlers - tree shaking!
import { init, GameLoop } from 'kontra';
import { Player } from './Objects/Player';
import { Obstacle } from './Objects/Obstacle';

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


const obstacle = new Obstacle(500, 200, 300, 200, "#945c12ff");

// Keyboard controls
const keys: KeyState = {};

window.addEventListener('keydown', (e: KeyboardEvent) => {
  keys[e.code] = true;
  
  const doDebug = true;
  if (doDebug) {
    console.log("Key Pressed " + e.code);
  }

  
  // CHange player standing position

  // DVORAK Q
  // Correr
  if (e.code === 'KeyX') {
    console.log('Q');
    player.run();
  }

  // DVORAK J
  // Agacharse
  if (e.code === 'KeyC') {
    console.log('J');
    player.crouch();
  }
  
  // DVORAK K
  // Stand
  if (e.code === 'KeyV') {
    console.log('K')
  }

});

window.addEventListener('keyup', (e: KeyboardEvent) => {
  keys[e.code] = false;

  const doDebug = true;
  if (doDebug) {
    console.log("Key Released " + e.code);
  }

  // DVORAK 1
  // HACER 1 de daño 
  if (e.code === 'Digit1') {
    player.getHurt(1);
  }

  // DVORAK 2
  // Hacer 2 de daño
  if (e.code === 'Digit2') {
    player.getHurt(2);
  }

  // DVORAK Q
  // Correr
  if (e.code === 'KeyX') {
    console.log('Q');
    player.standUp()
  }

  // DVORAK J
  if (e.code === 'KeyC') {
    console.log('J');
player.standUp()
  }
  
  // DVORAK K
  if (e.code === 'KeyV') {
    console.log('K')
  }
});

// Game loop
const loop = GameLoop({
  update() {
    // Move player based on keyboard input
    // Each move method directly updates the player's position
    if (keys['ArrowLeft']) player.moveLeft();
    if (keys['ArrowRight']) player.moveRight();
    if (keys['ArrowUp']) player.moveUp();
    if (keys['ArrowDown']) player.moveDown();

    // Agacharse
    if (keys['j']) {
      console.log('Agacharse')
    }

    // levantarse
    if (keys['k']) {
      console.log('Levantarse')

    }

    // Correr
    if (keys['q']) {
      console.log('Correr')

    }

    // Update all game objects
    player.update();
  },
  
  render() {
    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Render all game objects
    player.render();

    // Obstaculos
    obstacle.render();
    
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
