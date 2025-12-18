export class Geometry {
  static polygonArea(sides: number, radius: number): number {
    return (
      (sides * radius * radius * Math.sin((2 * Math.PI) / sides)) / 2
    );
  }

  static circleArea(radius: number): number {
    return Math.PI * radius * radius;
  }

  static ellipseArea(rx: number, ry: number): number {
    return Math.PI * rx * ry;
  }
}

