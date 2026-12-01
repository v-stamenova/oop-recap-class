import Shape from "./Shape.js"

export default class Cirlce extends Shape {
  private radius: number;

  public constructor(radius: number) {
    super();
    this.radius = 0;
  }
}
