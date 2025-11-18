import { Sprite } from 'kontra';
import { CollidedObject } from './CollidedObject';

type Status = "Standing" | "Crouched" | "Running"

const standingColors: string[] = ['#23aa5bff', '#175179ff', '#a06c19ff', '#5f2675ff', '#b33122ff'];
const runningColors: string[] = ['#36d879ff', '#3498db', '#ad7418ff', '#9b59b6', '#e74c3c'];
const crouchedColors: string[] = ['#085f2cff', '#124a70ff', '#8b5e15ff', '#7a448fff', '#581a13ff'];

const INITIAL_HP_COLOR = 0;

export class Player extends CollidedObject {
  private hpColor: number = 0;
  private isAlive: boolean = true;
  private readonly speed: number = 3;
  private status: Status = "Standing";


  constructor(x: number, y: number, private canvasWidth: number, private canvasHeight: number) {
    super(Sprite({
      x: x,
      y: y,
      width: 50,
      height: 50,
      color: standingColors[INITIAL_HP_COLOR]
    }));

    this.hpColor = INITIAL_HP_COLOR;

    this.collitionBoundary = {
      xLeft: this.sprite.x!,
      xRight: this.sprite.x! + this.sprite.width,
      yLeft: this.sprite.y!,
      yRight: this.sprite.y! + this.sprite.height
    }
  }


  /** Changes the player's body standing 
   * 
  */
  public standUp(): void {
    if (this.isAlive) {
      this.status = "Standing";
      this.sprite.color = standingColors[this.hpColor];
    }
  };
  public crouch(): void {
    if (!this.isAlive) {
      return;
    }
    this.status = "Crouched";
    this.sprite.color = crouchedColors[this.hpColor]
  }
  public run(): void {
    if (!this.isAlive) {
      return;
    }
    this.status = "Running";
    this.sprite.color = runningColors[this.hpColor]
  }
  /**
   * Move the player left by updating x coordinate
   */
  public moveLeft(): void {
    if (!this.isAlive) {
      return;
    }
    if (this.status === "Standing") {
      this.sprite.x! -= this.speed;
    } else if (this.status === "Running") {
      this.sprite.x! -= this.speed * 2.5
    } else if (this.status === "Crouched") {
      this.sprite.x! -= this.speed * 0.2
    }
    this.updateCollitionBoudaries()
  }

  /**
   * Move the player right by updating x coordinate
   */
  public moveRight(): void {
    if (!this.isAlive) {
      return;
    }
    if (this.status === "Standing") {
      this.sprite.x! += this.speed;
    } else if (this.status === "Running") {
      this.sprite.x! += this.speed * 2.5
    } else if (this.status === "Crouched") {
      this.sprite.x! += this.speed * 0.2
    }
    this.updateCollitionBoudaries()
  }

  /**
   * Move the player up by updating y coordinate
   */
  public moveUp(): void {
    if (!this.isAlive) {
      return;
    }
    if (this.status === "Standing") {
      this.sprite.y! -= this.speed;
    } else if (this.status === "Running") {
      this.sprite.y! -= this.speed * 2.5
    } else if (this.status === "Crouched") {
      this.sprite.y! -= this.speed * 0.2
    }
    this.updateCollitionBoudaries()
  }

  /**
   * Move the player down by updating y coordinate
   */
  public moveDown(): void {
    if (!this.isAlive) {
      return;
    }
    if (this.status === "Standing") {
      this.sprite.y! += this.speed;
    } else if (this.status === "Running") {
      this.sprite.y! += this.speed * 2.5
    } else if (this.status === "Crouched") {
      this.sprite.y! += this.speed * 0.2
    }
    this.updateCollitionBoudaries()
  }



  /**
   * Change the player's color to the next in the palette
   */
  public changeColor(): void {
    this.hpColor = (this.hpColor + 1) % standingColors.length;
    this.sprite.color = standingColors[this.hpColor];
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

  /**
   * Player receives damage
   */
  public getHurt(hit: number): void {
    if (hit < 0 || hit > 5) {
      throw new Error("Invalid DAMAGE value should be between 1 and 5");
    }

    // Recebió mas daño de la vida que tenia
    if (this.hpColor + hit >= standingColors.length) {
      this.die();
      return;
    }


    // Recibe la daño
    this.hpColor += hit;
    this.standUp();
  }

  private die() {
    this.sprite.color = '#000000ff';
    this.isAlive = false;
  }


  public verifyCollition(target: CollidedObject): boolean {
    
  }
}
