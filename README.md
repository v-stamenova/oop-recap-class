# OOP Recap Class


https://editor.plantuml.com/
```
@startuml
skinparam classAttributeIconSize 0
class Shape {
 # colour: Colour
 + constructor(colour: Colour)
 + <<abstract>> calculateArea(): number
 + <<abstract>> calculatePermiter() : number
}

class Colour {
  - colour: string
  + constructor(colour:string)
}
class Circle {
    - radius: number
    + constructor(colour: Colour, radius: number)
    + calculateArea() : number
    + calculatePerimeter(): number
}
class Rectangle {
    - height: number
    - width: number
    + constructor(colour: Colour, height: number, width: number)
    + calculateArea() : number
    + calculatePerimeter(): number
}
class Square {
    + constructor(colour: Colour, side: number)
}

Shape <|-- Rectangle
Shape <|-- Circle
Rectangle <|-- Square
Shape *-- Colour

@enduml
```