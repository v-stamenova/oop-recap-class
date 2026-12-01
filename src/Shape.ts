export default abstract class Shape {
  public abstract calculateArea(): number;
  public abstract calculatePerimeter(): number;
}

class Circle extends Shape {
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

class Rectangle extends Shape {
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