import Shape from "./Shape.js";
export default class Circle extends Shape {
  private radius: number;

  public constructor(radius: number) {
    super();
    this.radius = radius;
  }

  /**
   * calculates are of the circle
   * @returns the area of the circle
   */
  public override calculateArea(): number {
    return this.radius * this.radius * Math.PI;
  }

  /**
   * calculates the perimeter of the circle
   * @returns the perimeter of the circle
   */
  public override calculatePerimeter(): number {
    return 2* Math.PI * this.radius;
  }
}
