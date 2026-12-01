import Shape from "./Shape.js"


export default class Rectangle extends Shape {
  private height: number;
  private width: number;
  public constructor(radius: number) {
    super();
    this.width = 0;
    this.height = 0;
  }

  public override calculateArea(): number {
    return this.width * this.height
  }

  public override calculatePerimeter(): number {
    return (this.width + this.height) * 2
  }

}
