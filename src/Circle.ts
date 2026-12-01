import Shape from "./Shape.js";

export default class Circle extends Shape {
  private radius: number;

  public constructor(radius: number) {
    super();
    this.radius = radius;
  }

  public override calculatePerimeter(): number {
    return 2 * Math.PI * this.radius;
  }

  public override calculateArea() : number {
    return this.radius**2 * Math.PI;
  }
}
