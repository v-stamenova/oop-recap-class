// class Shape {
//  # colour: Colour
//  + constructor(colour: Colour)
//  + <<abstract>> calculateArea(): number
//  + <<abstract>> calculatePermiter() : number
// }

import Colour from "./Colour.js";

export default abstract class Shape {
  protected colour: Colour;

  public constructor(colour: Colour) {
    this.colour = colour;
  }

  public abstract calculateArea(): number;

  public abstract calculatePerimeter(): number;
}
