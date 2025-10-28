# OOP Architecture Documentation

This document explains the Object-Oriented Programming architecture of the Kontra game.

## 🏗️ Class Structure

### Player Class (`src/Player.ts`)

**Responsibilities:**
- Manage player sprite creation and state
- Handle player movement (left, right, up, down)
- Handle color changing
- Enforce boundary constraints

**Key Properties:**
- `sprite` - The underlying Kontra sprite (private)
- `colorIndex` - Current color palette index (private)
- `colors` - Array of available colors (private, readonly)
- `speed` - Movement speed (private, readonly)
- `canvasWidth`, `canvasHeight` - Canvas dimensions for boundary checking

**Public Methods:**
- `moveLeft()`, `moveRight()`, `moveUp()`, `moveDown()` - Move player by directly updating coordinates
- `changeColor()` - Cycle through color palette
- `update()` - Update sprite state (placeholder for future features)
- `render()` - Render the sprite
- `getPosition()` - Get current position
- `getSprite()` - Access underlying Kontra sprite

**Private Methods:**
- `enforceBoundaries()` - Keeps player within canvas bounds

**Design Patterns:**
- **Encapsulation** - Internal sprite details are hidden
- **Single Responsibility** - Only manages player-related logic
- **Information Hiding** - Private properties protect internal state

### Obstacle Class (`src/Obstacle.ts`)

**Responsibilities:**
- Manage obstacle sprite creation and state
- Handle autonomous movement with wall bouncing
- Provide factory method for random obstacle creation

**Key Properties:**
- `sprite` - The underlying Kontra sprite (private)
- `colors` - Array of available colors (private, readonly)
- `canvasWidth`, `canvasHeight` - Canvas dimensions for boundary checking

**Public Methods:**
- `update()` - Update sprite state and handle wall bouncing
- `render()` - Render the sprite
- `getPosition()` - Get current position
- `getDimensions()` - Get width and height
- `setVelocity(dx, dy)` - Modify movement velocity
- `getSprite()` - Access underlying Kontra sprite

**Static Methods:**
- `createRandom(width, height)` - Factory method to create random obstacles

**Design Patterns:**
- **Factory Pattern** - `createRandom()` static method
- **Encapsulation** - Internal sprite details are hidden
- **Single Responsibility** - Only manages obstacle-related logic

## 🎓 Teaching-Friendly Design Choices

### Coordinate-Based Movement

This implementation uses **direct coordinate updates** instead of velocity-based physics:

```typescript
// Direct approach (easier to understand)
public moveLeft(): void {
  this.sprite.x! -= this.speed;  // Directly change position
  this.enforceBoundaries();      // Check boundaries
}
```

**Why this is better for teaching:**
- ✅ **Clearer cause and effect** - "Move left" immediately changes the x coordinate
- ✅ **Simpler mental model** - No need to understand velocity, acceleration, or physics
- ✅ **Direct observation** - Each method call has an immediate, visible result
- ✅ **Easier debugging** - Students can see exactly where position changes happen
- ✅ **Better encapsulation example** - `enforceBoundaries()` demonstrates a private helper method

**Alternative (velocity-based) approach:**
```typescript
// More complex physics-based approach
public moveLeft(): void {
  this.velocity.x = -this.speed;  // Set velocity
}
// Position updates in separate update() method
public update(): void {
  this.x += this.velocity.x;      // Apply velocity
  this.enforceBoundaries();
}
```

This is more realistic for games but adds complexity that can distract from core OOP concepts.

## 🎯 Benefits of This OOP Design

### 1. **Separation of Concerns**
Each class has a clear, single responsibility:
- `Player` handles player logic
- `Obstacle` handles obstacle logic
- `main.ts` orchestrates the game loop

### 2. **Reusability**
```typescript
// Easy to create multiple players or obstacles
const player1 = new Player(100, 100, canvasWidth, canvasHeight);
const player2 = new Player(200, 200, canvasWidth, canvasHeight);

// Factory pattern makes obstacle creation simple
const obstacle = Obstacle.createRandom(canvasWidth, canvasHeight);
```

### 3. **Maintainability**
- Changes to player behavior only affect `Player.ts`
- Changes to obstacle behavior only affect `Obstacle.ts`
- No need to modify main game loop for internal changes

### 4. **Testability**
Each class can be unit tested independently:
```typescript
// Example test
const player = new Player(0, 0, 800, 600);
player.moveRight();
player.update();
const pos = player.getPosition();
// Assert position changed correctly
```

### 5. **Type Safety**
TypeScript ensures compile-time safety:
```typescript
const obstacles: Obstacle[] = []; // Type-safe array
obstacles.push(new Obstacle(10, 10, 800, 600)); // ✓ OK
obstacles.push(new Player(10, 10, 800, 600));   // ✗ Type error!
```

### 6. **Extensibility**
Easy to add new features:
```typescript
// Add new method to Player class
public takeDamage(amount: number): void {
  this.health -= amount;
}

// Create specialized obstacles
class FastObstacle extends Obstacle {
  constructor(x: number, y: number, width: number, height: number) {
    super(x, y, width, height);
    this.setVelocity(5, 5); // Faster!
  }
}
```

## 📐 UML Class Diagram

```
┌─────────────────────────┐
│       Player            │
├─────────────────────────┤
│ - sprite                │
│ - colorIndex: number    │
│ - colors: string[]      │
│ - speed: number         │
│ - canvasWidth: number   │
│ - canvasHeight: number  │
├─────────────────────────┤
│ + moveLeft()            │
│ + moveRight()           │
│ + moveUp()              │
│ + moveDown()            │
│ + changeColor()         │
│ + update()              │
│ + render()              │
│ + getPosition()         │
│ - enforceBoundaries()   │
└─────────────────────────┘

┌─────────────────────────┐
│      Obstacle           │
├─────────────────────────┤
│ - sprite                │
│ - colors: string[]      │
│ - canvasWidth: number   │
│ - canvasHeight: number  │
├─────────────────────────┤
│ + update()              │
│ + render()              │
│ + getPosition()         │
│ + getDimensions()       │
│ + setVelocity()         │
│ + createRandom() static │
└─────────────────────────┘
```

## 🔄 Interaction Flow

```
main.ts
  │
  ├──> Creates Player instance
  │     └──> Player creates internal Kontra Sprite
  │
  ├──> Creates Obstacle instances (via factory)
  │     └──> Each Obstacle creates internal Kontra Sprite
  │
  └──> Game Loop
        │
        ├──> update()
        │     ├──> Handle keyboard input
        │     ├──> Call player.moveLeft/Right/Up/Down()
        │     ├──> Call player.update()
        │     └──> Call obstacle.update() for each
        │
        └──> render()
              ├──> Call player.render()
              └──> Call obstacle.render() for each
```

## 💡 OOP Principles Applied

### **Encapsulation**
- Internal `sprite` objects are private
- Public methods provide controlled access
- Implementation details are hidden

### **Abstraction**
- High-level methods like `moveLeft()` hide complexity
- Users don't need to know about `dx`/`dy` internals

### **Single Responsibility Principle (SRP)**
- Each class has one reason to change
- Player manages player logic only
- Obstacle manages obstacle logic only

### **DRY (Don't Repeat Yourself)**
- Common obstacle logic in one class
- Reusable player logic in one class

## 🚀 Future Enhancements

With this OOP structure, you can easily add:

1. **Inheritance**
   ```typescript
   class Enemy extends Obstacle {
     // AI behavior
   }
   ```

2. **Interfaces**
   ```typescript
   interface IGameEntity {
     update(): void;
     render(): void;
     getPosition(): { x: number; y: number };
   }
   ```

3. **Collision Detection**
   ```typescript
   class CollisionManager {
     checkCollision(entity1: IGameEntity, entity2: IGameEntity): boolean
   }
   ```

4. **Game State Management**
   ```typescript
   class GameState {
     private score: number;
     private level: number;
     // ...
   }
   ```

This architecture provides a solid foundation for expanding your game! 🎮
