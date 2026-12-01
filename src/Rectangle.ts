import Shape from "./Shape.js"
export default class Rectangle extends Shape{
  private height: number;

  private width: number;

  public constructor(width:number, height:number){
    super();
    this.width = width;
    this.height = height;
  }

  public override calculatePerimeter(): number {
    return 2 * this.width + 2 * this.height;
  }

  public override calculateArea(): number {
    return this.height * this.width;
  }
}
