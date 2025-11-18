import { Sprite } from 'kontra';
import { CollidedObject } from './CollidedObject.ts';

export class Obstacle extends CollidedObject {

  constructor(
    x: number,
    y: number,
    alto: number,
    ancho: number,
    color: string,
  ) {
    super(Sprite({
      x: x,
      y: y,
      width: ancho,
      height: alto,
      color: color,
    }))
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
