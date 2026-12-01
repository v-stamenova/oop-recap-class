import Colour from "./Colour.js";

export default abstract class Shape {
  protected colour: Colour;

  public constructor(colour: Colour) {
    this.colour = colour;
  }

  public abstract calculateArea(): number;
  public abstract calculatePerimeter(): number;
}

class Circle extends Shape {
  private radius: number;

  public constructor(radius: number, colour: Colour) {
    super(colour);
    this.radius = radius;
  }

  public override calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  public override calculateArea() : number {
    return this.radius**2 * Math.PI;
  }
}

class Rectangle extends Shape {
  private height: number;
  private width: number;

  public constructor(height: number, width: number, colour: Colour) {
    super(colour);
    this.height = height;
    this.width = width;
  }

  public override calculatePerimeter(): number {
    return 2 * this.height + 2 * this.width;
  }

  public override calculateArea() : number {
    return this.height * this.width;
  }
}
