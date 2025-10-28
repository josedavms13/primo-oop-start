import { Sprite } from 'kontra';

export class Player {
  private sprite: ReturnType<typeof Sprite>;
  private colorIndex: number = 0;
  private readonly colors: string[] = ['#3498db', '#e74c3c', '#2ecc71', '#f39c12', '#9b59b6'];
  private readonly speed: number = 3;

  constructor(x: number, y: number, private canvasWidth: number, private canvasHeight: number) {
    this.sprite = Sprite({
      x: x,
      y: y,
      width: 50,
      height: 50,
      color: this.colors[0],
      dx: 0,
      dy: 0,
      
      update: () => {
        // Update position based on velocity
        this.sprite.x! += this.sprite.dx!;
        this.sprite.y! += this.sprite.dy!;
        
        // Boundary checking
        if (this.sprite.x! < 0) this.sprite.x = 0;
        if (this.sprite.y! < 0) this.sprite.y = 0;
        if (this.sprite.x! + this.sprite.width! > this.canvasWidth) {
          this.sprite.x = this.canvasWidth - this.sprite.width!;
        }
        if (this.sprite.y! + this.sprite.height! > this.canvasHeight) {
          this.sprite.y = this.canvasHeight - this.sprite.height!;
        }
      }
    });
  }

  /**
   * Move the player based on keyboard input
   */
  public moveLeft(): void {
    this.sprite.dx = -this.speed;
  }

  public moveRight(): void {
    this.sprite.dx = this.speed;
  }

  public moveUp(): void {
    this.sprite.dy = -this.speed;
  }

  public moveDown(): void {
    this.sprite.dy = this.speed;
  }

  public stopHorizontal(): void {
    this.sprite.dx = 0;
  }

  public stopVertical(): void {
    this.sprite.dy = 0;
  }

  /**
   * Change the player's color to the next in the palette
   */
  public changeColor(): void {
    this.colorIndex = (this.colorIndex + 1) % this.colors.length;
    this.sprite.color = this.colors[this.colorIndex];
  }

  /**
   * Update the player's state
   */
  public update(): void {
    this.sprite.update!();
  }

  /**
   * Render the player
   */
  public render(): void {
    this.sprite.render!();
  }

  /**
   * Get the player's position
   */
  public getPosition(): { x: number; y: number } {
    return {
      x: this.sprite.x!,
      y: this.sprite.y!
    };
  }

  /**
   * Get the underlying Kontra sprite
   */
  public getSprite(): ReturnType<typeof Sprite> {
    return this.sprite;
  }
}
