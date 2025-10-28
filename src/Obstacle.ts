import { Sprite } from 'kontra';

export class Obstacle {
  private sprite: ReturnType<typeof Sprite>;
  private readonly colors: string[] = ['#e74c3c', '#f39c12', '#2ecc71', '#9b59b6'];

  constructor(
    x: number, 
    y: number, 
    private canvasWidth: number, 
    private canvasHeight: number
  ) {
    const randomColor = this.colors[Math.floor(Math.random() * this.colors.length)];
    const randomDx = (Math.random() - 0.5) * 2;
    const randomDy = (Math.random() - 0.5) * 2;

    this.sprite = Sprite({
      x: x,
      y: y,
      width: 40,
      height: 40,
      color: randomColor,
      dx: randomDx,
      dy: randomDy,
      
      update: () => {
        // Update position
        this.sprite.x! += this.sprite.dx!;
        this.sprite.y! += this.sprite.dy!;
        
        // Bounce off walls
        if (this.sprite.x! < 0 || this.sprite.x! + this.sprite.width! > this.canvasWidth) {
          this.sprite.dx = -this.sprite.dx!;
        }
        if (this.sprite.y! < 0 || this.sprite.y! + this.sprite.height! > this.canvasHeight) {
          this.sprite.dy = -this.sprite.dy!;
        }
      }
    });
  }

  /**
   * Create a random obstacle within canvas bounds
   */
  public static createRandom(canvasWidth: number, canvasHeight: number): Obstacle {
    const x = Math.random() * (canvasWidth - 40);
    const y = Math.random() * (canvasHeight - 40);
    return new Obstacle(x, y, canvasWidth, canvasHeight);
  }

  /**
   * Update the obstacle's state
   */
  public update(): void {
    this.sprite.update!();
  }

  /**
   * Render the obstacle
   */
  public render(): void {
    this.sprite.render!();
  }

  /**
   * Get the obstacle's position
   */
  public getPosition(): { x: number; y: number } {
    return {
      x: this.sprite.x!,
      y: this.sprite.y!
    };
  }

  /**
   * Get the obstacle's dimensions
   */
  public getDimensions(): { width: number; height: number } {
    return {
      width: this.sprite.width!,
      height: this.sprite.height!
    };
  }

  /**
   * Change the obstacle's velocity (for interaction)
   */
  public setVelocity(dx: number, dy: number): void {
    this.sprite.dx = dx;
    this.sprite.dy = dy;
  }

  /**
   * Get the underlying Kontra sprite
   */
  public getSprite(): ReturnType<typeof Sprite> {
    return this.sprite;
  }
}
