import Shape from "./Shape.js";

export default class Rectangle extends Shape {
  private height: number;
  private width: number;

  public constructor(height: number, width: number) {
    super();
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
