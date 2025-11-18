import { Sprite } from "kontra";

export type CollitionBoundary = {
    xLeft: number,
    xRight: number,
    yLeft: number,
    yRight: number
}

export class CollidedObject {
    protected collitionBoundary: CollitionBoundary;
    protected sprite: Sprite;

    constructor(sprite: Sprite) {
        this.sprite = sprite;

        this.collitionBoundary = {
            xLeft: this.sprite.x!,
            xRight: this.sprite.x! + this.sprite.width,
            yLeft: this.sprite.y!,
            yRight: this.sprite.y! + this.sprite.height
        }
    }

    protected updateCollitionBoudaries() {
        if (!this.sprite) {
            throw new Error("Sprite needs to be set up before using this method")
        }
        this.collitionBoundary = {
            xLeft: this.sprite.x!,
            xRight: this.sprite.x! + this.sprite.width,
            yLeft: this.sprite.y!,
            yRight: this.sprite.y! + this.sprite.height
        }
        console.log(this.collitionBoundary)
    }


    get collisionBoundaries() {
        return this.collitionBoundary;
    }
}
