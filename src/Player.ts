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
      color: this.colors[0]
    });
  }

  /**
   * Move the player left by updating x coordinate
   */
  public moveLeft(): void {
    this.sprite.x! -= this.speed;
    this.enforceBoundaries();
  }

  /**
   * Move the player right by updating x coordinate
   */
  public moveRight(): void {
    this.sprite.x! += this.speed;
    this.enforceBoundaries();
  }

  /**
   * Move the player up by updating y coordinate
   */
  public moveUp(): void {
    this.sprite.y! -= this.speed;
    this.enforceBoundaries();
  }

  /**
   * Move the player down by updating y coordinate
   */
  public moveDown(): void {
    this.sprite.y! += this.speed;
    this.enforceBoundaries();
  }

  /**
   * Enforce boundary constraints to keep player on screen
   */
  private enforceBoundaries(): void {
    // Keep player within left and right boundaries
    if (this.sprite.x! < 0) {
      this.sprite.x = 0;
    }
    if (this.sprite.x! + this.sprite.width! > this.canvasWidth) {
      this.sprite.x = this.canvasWidth - this.sprite.width!;
    }

    // Keep player within top and bottom boundaries
    if (this.sprite.y! < 0) {
      this.sprite.y = 0;
    }
    if (this.sprite.y! + this.sprite.height! > this.canvasHeight) {
      this.sprite.y = this.canvasHeight - this.sprite.height!;
    }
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
   * (No longer needed for movement, but kept for consistency with game loop)
   */
  public update(): void {
    // Movement is now handled directly in move methods
    // This method can be used for other updates like animations in the future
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
