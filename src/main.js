// Import only the Kontra modules you need
// This is the power of module bundlers - tree shaking!
import { init, GameLoop, Sprite } from 'kontra';

// Initialize Kontra
const { canvas, context } = init('game');

// Set canvas size
canvas.width = 800;
canvas.height = 600;

// Create a player sprite
const player = Sprite({
  x: 100,
  y: 100,
  width: 50,
  height: 50,
  color: '#3498db',
  dx: 0,
  dy: 0,
  
  update() {
    // Update position based on velocity
    this.x += this.dx;
    this.y += this.dy;
    
    // Boundary checking
    if (this.x < 0) this.x = 0;
    if (this.y < 0) this.y = 0;
    if (this.x + this.width > canvas.width) this.x = canvas.width - this.width;
    if (this.y + this.height > canvas.height) this.y = canvas.height - this.height;
  }
});

// Create some obstacles
const obstacles = [];
const colors = ['#e74c3c', '#f39c12', '#2ecc71', '#9b59b6'];

for (let i = 0; i < 5; i++) {
  obstacles.push(Sprite({
    x: Math.random() * (canvas.width - 40),
    y: Math.random() * (canvas.height - 40),
    width: 40,
    height: 40,
    color: colors[Math.floor(Math.random() * colors.length)],
    dx: (Math.random() - 0.5) * 2,
    dy: (Math.random() - 0.5) * 2,
    
    update() {
      this.x += this.dx;
      this.y += this.dy;
      
      // Bounce off walls
      if (this.x < 0 || this.x + this.width > canvas.width) {
        this.dx = -this.dx;
      }
      if (this.y < 0 || this.y + this.height > canvas.height) {
        this.dy = -this.dy;
      }
    }
  }));
}

// Keyboard controls
const keys = {};
let playerColorIndex = 0;
const playerColors = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'];

window.addEventListener('keydown', (e) => {
  keys[e.code] = true;
  
  // Change player color on spacebar
  if (e.code === 'Space') {
    playerColorIndex = (playerColorIndex + 1) % playerColors.length;
    player.color = playerColors[playerColorIndex];
  }
});

window.addEventListener('keyup', (e) => {
  keys[e.code] = false;
});

// Game loop
const loop = GameLoop({
  update() {
    // Update player velocity based on keyboard input
    player.dx = 0;
    player.dy = 0;
    
    const speed = 3;
    if (keys['ArrowLeft']) player.dx = -speed;
    if (keys['ArrowRight']) player.dx = speed;
    if (keys['ArrowUp']) player.dy = -speed;
    if (keys['ArrowDown']) player.dy = speed;
    
    // Update all sprites
    player.update();
    obstacles.forEach(obstacle => obstacle.update());
  },
  
  render() {
    // Clear the canvas
    context.clearRect(0, 0, canvas.width, canvas.height);
    
    // Render all sprites
    player.render();
    obstacles.forEach(obstacle => obstacle.render());
    
    // Draw score/info
    context.fillStyle = '#2c3e50';
    context.font = '20px Arial';
    context.fillText(`Player Position: (${Math.floor(player.x)}, ${Math.floor(player.y)})`, 10, 30);
  }
});

// Start the game
loop.start();

console.log('🎮 Game started! Module bundler is working correctly.');
console.log('📦 Kontra modules imported:', 'init, GameLoop, Sprite');
