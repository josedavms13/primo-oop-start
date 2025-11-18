# Kontra Game with Module Bundler + TypeScript

A simple game built with [Kontra.js](https://straker.github.io/kontra/) using Vite as a module bundler and TypeScript for type safety.

## 📦 What is a Module Bundler?

A **module bundler** is a tool that takes multiple JavaScript files (modules) and combines them into optimized bundles for the browser. Think of it like a smart packager that:

1. **Resolves dependencies** - Automatically finds and includes all the code you need
2. **Tree-shaking** - Removes unused code to reduce file size
3. **Transforms code** - Converts modern JavaScript to browser-compatible code
4. **Optimizes assets** - Minifies and compresses your code for production
5. **Hot Module Replacement (HMR)** - Updates code in the browser without full page reload during development

### Why Use a Module Bundler with Kontra?

**Without a bundler:**
```html
<!-- You'd have to manually include everything -->
<script src="kontra.min.js"></script>
<script>
  // Access everything through the global 'kontra' object
  let { init, Sprite, GameLoop } = kontra;
</script>
```

**With a bundler + TypeScript (like Vite):**
```typescript
// Import only what you need - cleaner and smaller bundle
import { init, Sprite, GameLoop } from 'kontra';

// TypeScript provides autocomplete and type checking
// Tree-shaking automatically removes unused Kontra features
// Result: smaller, faster, safer game!
```

### Benefits for Kontra Games:

- ✅ **Smaller bundle size** - Only include the Kontra features you use
- ✅ **Better code organization** - Split your game into multiple files
- ✅ **Type safety** - TypeScript catches errors before runtime
- ✅ **IntelliSense** - Get autocomplete and documentation in your IDE
- ✅ **Modern JavaScript** - Use ES6+ features without worry
- ✅ **Fast development** - Instant updates with hot module replacement
- ✅ **Easy dependency management** - npm handles Kontra updates

## 🚀 Getting Started

### 1. Install Dependencies

```bash
npm install
```

This installs:
- `vite` - The module bundler (dev server + build tool)
- `typescript` - TypeScript compiler for type checking
- `kontra` - The game engine

### 2. Run Development Server

```bash
npm run dev
```

This starts a development server at `http://localhost:3000` with:
- 🔥 Hot Module Replacement (changes appear instantly)
- 🔍 Source maps for easy debugging
- ⚡ Lightning-fast rebuild times

### 3. Build for Production

```bash
npm run build
```

This creates an optimized production build in the `dist/` folder with:
- 📦 Minified and compressed code
- 🌳 Tree-shaken dependencies (unused code removed)
- 🚀 Optimized assets for fast loading

### 4. Preview Production Build

```bash
npm run preview
```

Test the production build locally before deployment.

## 🎮 Game Controls

- **Arrow Keys** - Move the blue square
- **Spacebar** - Change player color

## 📁 Project Structure

```
kontra2/
├── src/
│   ├── main.ts          # Main game loop and orchestration
│   ├── Player.ts        # Player class (OOP)
│   └── Obstacle.ts      # Obstacle class (OOP)
├── index.html           # HTML template
├── package.json         # Dependencies and scripts
├── tsconfig.json        # TypeScript configuration
├── vite.config.js       # Vite bundler configuration
├── TEACHING-GUIDE.md    # Step-by-step OOP learning guide
├── OOP-ARCHITECTURE.md  # Technical OOP documentation
└── README.md           # This file
```

## 🏗️ OOP Architecture

This project uses **Object-Oriented Programming** principles with **coordinate-based movement** for clarity:

- **`Player` class** - Encapsulates player logic with direct position updates
- **`Obstacle` class** - Manages autonomous obstacles with wall bouncing
- **Separation of concerns** - Each class has a single responsibility
- **TypeScript types** - Full type safety across all classes
- **Teaching-friendly** - Simple, direct movement instead of velocity-based physics

### 📚 Documentation

- **[TEACHING-GUIDE.md](./TEACHING-GUIDE.md)** - Learn OOP concepts step-by-step with exercises
- **[OOP-ARCHITECTURE.md](./OOP-ARCHITECTURE.md)** - Detailed technical documentation

## 🔧 How It Works Behind the Scenes

### Module Resolution
When you write `import { init } from 'kontra'`, Vite:
1. Looks in `node_modules/kontra`
2. Reads the package's entry point
3. Bundles only the `init` function and its dependencies
4. Creates an optimized bundle

### Development Mode
```bash
npm run dev
```
- Vite serves files with ES modules (no bundling needed!)
- TypeScript is transpiled on-the-fly
- Changes are reflected instantly via HMR
- Source maps make debugging easy
- Type errors shown in real-time

### Production Mode
```bash
npm run build
```
- Rolls up all modules into optimized bundles
- Minifies JavaScript (removes whitespace, shortens variable names)
- Tree-shakes unused code
- Generates browser-compatible output

## 🎯 Extending This Game

### Add More Kontra Features

```typescript
// Import additional modules as needed
import { init, Sprite, GameLoop, TileEngine, Pool } from 'kontra';

// TypeScript will provide autocomplete for all Kontra features!
```

### TypeScript Tips with Kontra

Kontra's TypeScript definitions may show some strict null warnings. This is normal - the library uses optional properties. You can:
- Use non-null assertions (`!`) when you know a property exists
- Adjust `tsconfig.json` strictness if needed
- The game will still compile and run perfectly!

### Organize Code into Multiple Files

```typescript
// src/player.ts
import { Sprite } from 'kontra';
export function createPlayer() { ... }

// src/main.ts
import { createPlayer } from './player';
```

The bundler handles all the imports automatically, and TypeScript ensures type safety across files!

### Add Assets

```javascript
// Vite handles images, sounds, etc.
import playerImage from './assets/player.png';
```

## 📚 Learn More

- [Kontra.js Documentation](https://straker.github.io/kontra/)
- [Vite Documentation](https://vitejs.dev/)
- [JavaScript Modules (MDN)](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

## 💡 Tips

1. **Keep imports specific** - Only import what you need for better tree-shaking
2. **Use dev server during development** - Much faster than rebuilding
3. **Test production builds** - They're optimized differently than dev builds
4. **Check bundle size** - Run `npm run build` and check the `dist/` folder

Happy game development! 🎮
