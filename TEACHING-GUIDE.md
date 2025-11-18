# Teaching Guide: Learning OOP with This Game

This guide helps you understand Object-Oriented Programming (OOP) concepts through this simple game.

## 🎯 What is Object-Oriented Programming?

**OOP** is a way of organizing code by grouping related data and functions together into "objects." Think of it like organizing things in real life:

- A **car** object has properties (color, speed, fuel) and actions (accelerate, brake, turn)
- A **player** object has properties (position, color) and actions (move, changeColor)

## 🎮 Understanding the Player Class

### What is a Class?

A **class** is like a blueprint. The `Player` class is a blueprint for creating player objects.

```typescript
const player = new Player(100, 100, 800, 600);
```

This creates a **new player object** starting at position (100, 100) on a canvas of 800x600 pixels.

### Properties (What the Player Has)

Open `src/Player.ts` and look at the properties:

```typescript
private sprite: ReturnType<typeof Sprite>;    // The visual sprite
private colorIndex: number = 0;               // Current color
private readonly colors: string[] = [...];    // Available colors
private readonly speed: number = 3;           // Movement speed
```

**Key concepts:**
- `private` = Only the Player class can access these
- `readonly` = Can't be changed after initialization
- Properties store the **state** of the object

### Methods (What the Player Can Do)

Methods are functions that belong to a class:

```typescript
public moveLeft(): void {
  this.sprite.x! -= this.speed;  // Decrease x coordinate
  this.enforceBoundaries();       // Keep on screen
}
```

**Key concepts:**
- `public` = Anyone can call this method
- `this.` = Refers to the current object's properties
- Methods define the **behavior** of the object

### Encapsulation Example

Notice the `enforceBoundaries()` method is **private**:

```typescript
private enforceBoundaries(): void {
  if (this.sprite.x! < 0) {
    this.sprite.x = 0;
  }
  // ... more boundary checks
}
```

**Why private?**
- It's an internal detail that users don't need to know about
- It's called automatically by `moveLeft()`, `moveRight()`, etc.
- This is **encapsulation** - hiding internal complexity

## 🎮 Understanding the Obstacle Class

### Factory Pattern

The Obstacle class has a special **static method**:

```typescript
public static createRandom(canvasWidth: number, canvasHeight: number): Obstacle {
  const x = Math.random() * (canvasWidth - 40);
  const y = Math.random() * (canvasHeight - 40);
  return new Obstacle(x, y, canvasWidth, canvasHeight);
}
```

**What's a static method?**
- You call it on the **class itself**, not on an object
- `Obstacle.createRandom(800, 600)` creates a new obstacle at a random position
- This is the **Factory Pattern** - a method that creates objects for you

### Autonomous Behavior

Obstacles move on their own. Look at the `update()` method:

```typescript
update() {
  this.sprite.x! += this.sprite.dx!;  // Move horizontally
  this.sprite.y! += this.sprite.dy!;  // Move vertically
  
  // Bounce off walls
  if (this.sprite.x! < 0 || this.sprite.x! + this.sprite.width! > canvasWidth) {
    this.sprite.dx = -this.sprite.dx!;  // Reverse direction
  }
}
```

Each obstacle has its **own behavior** independent of the player!

## 📝 Key OOP Concepts Demonstrated

### 1. **Encapsulation**

**Hiding internal details:**

```typescript
// Good - User doesn't need to know about sprite internals
player.moveLeft();

// Bad - Direct access to internals (we prevent this with 'private')
player.sprite.x -= 3;  // ❌ Can't do this!
```

**Why it matters:**
- Makes code easier to use
- You can change internals without breaking other code
- Prevents accidental misuse

### 2. **Abstraction**

**Simple interface, complex implementation:**

```typescript
player.changeColor();  // Simple to use
```

Behind the scenes, it:
1. Increments the color index
2. Uses modulo to wrap around
3. Updates the sprite's color property

**Why it matters:**
- Users don't need to understand the complexity
- One simple method call does everything

### 3. **Single Responsibility Principle**

Each class has **one job**:

- `Player` class → Manages player logic **only**
- `Obstacle` class → Manages obstacle logic **only**
- `main.ts` → Coordinates the game loop

**Why it matters:**
- Easier to understand
- Easier to test
- Changes to one thing don't break others

### 4. **Separation of Concerns**

If you want to change how the player moves:
- ✅ Edit `Player.ts`
- ❌ Don't touch `Obstacle.ts` or `main.ts`

If you want to add new obstacle types:
- ✅ Edit or extend `Obstacle.ts`
- ❌ Don't touch `Player.ts` or `main.ts`

## 🧪 Exercises to Try

### Exercise 1: Change the Player Speed

1. Open `src/Player.ts`
2. Find the line: `private readonly speed: number = 3;`
3. Change `3` to `5` or `10`
4. Run the game - the player moves faster!

**What you learned:** How properties control object behavior

### Exercise 2: Add More Colors

1. Open `src/Player.ts`
2. Find the `colors` array
3. Add a new color: `'#1abc9c'`
4. Press spacebar in the game to see your new color!

**What you learned:** How to modify object state

### Exercise 3: Change Obstacle Speed

1. Open `src/Obstacle.ts`
2. Find the constructor where `dx` and `dy` are set
3. Change `(Math.random() - 0.5) * 2` to `(Math.random() - 0.5) * 4`
4. Obstacles move faster!

**What you learned:** How different objects can have different behaviors

### Exercise 4: Add a New Method

Add a method to teleport the player to the center:

```typescript
// Add this to Player.ts
public teleportToCenter(): void {
  this.sprite.x = this.canvasWidth / 2 - this.sprite.width! / 2;
  this.sprite.y = this.canvasHeight / 2 - this.sprite.height! / 2;
}
```

Then call it from `main.ts` when pressing 'C':

```typescript
// Add to the keydown event listener
if (e.code === 'KeyC') {
  player.teleportToCenter();
}
```

**What you learned:** How to add new behaviors to a class

## 🚀 Advanced Challenges

### Challenge 1: Create a Larger Player

Make a `BigPlayer` class that extends `Player`:

```typescript
export class BigPlayer extends Player {
  constructor(x: number, y: number, canvasWidth: number, canvasHeight: number) {
    super(x, y, canvasWidth, canvasHeight);
    // Override size after construction
    this.getSprite().width = 100;
    this.getSprite().height = 100;
  }
}
```

**Concepts:** Inheritance, extending classes

### Challenge 2: Add Collision Detection

Add a method to check if player touches an obstacle:

```typescript
// Add to Player.ts
public collidesWith(obstacle: Obstacle): boolean {
  const playerX = this.sprite.x!;
  const playerY = this.sprite.y!;
  const obstaclePos = obstacle.getPosition();
  const obstacleDim = obstacle.getDimensions();
  
  return playerX < obstaclePos.x + obstacleDim.width &&
         playerX + this.sprite.width! > obstaclePos.x &&
         playerY < obstaclePos.y + obstacleDim.height &&
         playerY + this.sprite.height! > obstaclePos.y;
}
```

**Concepts:** Object interaction, method parameters

### Challenge 3: Score System

Create a `GameState` class to track score:

```typescript
export class GameState {
  private score: number = 0;
  
  public addPoints(points: number): void {
    this.score += points;
  }
  
  public getScore(): number {
    return this.score;
  }
}
```

**Concepts:** State management, getters/setters

## 📚 What You've Learned

By studying this game, you've learned:

✅ **Classes** - Blueprints for creating objects  
✅ **Objects** - Instances of classes with their own data  
✅ **Properties** - Data that objects store  
✅ **Methods** - Functions that objects can perform  
✅ **Encapsulation** - Hiding internal details  
✅ **Public vs Private** - Access control  
✅ **Static Methods** - Functions on the class itself  
✅ **Factory Pattern** - Methods that create objects  
✅ **Single Responsibility** - One class, one job  

## 🎓 Next Steps

1. **Experiment** - Change values and see what happens
2. **Add features** - Try the exercises above
3. **Create new classes** - Make a `PowerUp` or `Enemy` class
4. **Study the code** - Read each file and understand how it works
5. **Ask questions** - If something is confusing, research or ask!

Remember: The best way to learn OOP is by **doing**. Modify this game, break it, fix it, and make it your own! 🚀
