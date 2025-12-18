import { ShapeModel} from '../../model/ShapeModel';
import { Random } from './Random';
import { Geometry } from './Geometry';
import { Config } from '../../core/Config';
import { ShapeConstans } from '../constans';
import { ShapeType } from '../types';

export class ShapeFactory {
  static XMultiplayer: number = 1.2;
  static YMultiplayer: number = 0.8;

  static create(
    x = Random.range(ShapeConstans.X_RANGE[0], ShapeConstans.X_RANGE[1]), 
    y = Random.range(ShapeConstans.Y_RANGE[0], ShapeConstans.Y_RANGE[1])
  ): ShapeModel {
    let type: ShapeType = Random.pick(Object.values(ShapeConstans.SHAPES_TYPES).map((shape) => shape.type));
    
    const [minRadius, maxRadius] = ShapeConstans.BASE_RADIUS;
    const geometryRadius = Random.range(minRadius, maxRadius);

    let sides: number = 0;
    let area = 0;

    switch (type) {
      case ShapeConstans.SHAPES_TYPES.triangle.type:
        sides = ShapeConstans.SHAPES_TYPES.triangle.sides[0]
        area = Geometry.polygonArea(sides, geometryRadius);
        break;

      case ShapeConstans.SHAPES_TYPES.square.type:
        sides = ShapeConstans.SHAPES_TYPES.square.sides[0]
        area = Geometry.polygonArea(sides, geometryRadius);
        break;

      case ShapeConstans.SHAPES_TYPES.pentagon.type:
        sides = ShapeConstans.SHAPES_TYPES.pentagon.sides[0]
        area = Geometry.polygonArea(sides, geometryRadius);
        break;

      case ShapeConstans.SHAPES_TYPES.hexagon.type:
        sides = ShapeConstans.SHAPES_TYPES.hexagon.sides[0]
        area = Geometry.polygonArea(sides, geometryRadius);
        break;

      case ShapeConstans.SHAPES_TYPES.circle.type:
        area = Geometry.circleArea(geometryRadius);
        break;

      case ShapeConstans.SHAPES_TYPES.ellipse.type:
        area = Geometry.ellipseArea(geometryRadius * this.XMultiplayer, geometryRadius * this.YMultiplayer);
        break;

      case ShapeConstans.SHAPES_TYPES.random.type:
        sides = Random.int(ShapeConstans.SHAPES_TYPES.random.sides[0], ShapeConstans.SHAPES_TYPES.random.sides[1]);
        area = Geometry.polygonArea(sides, geometryRadius);
        break;
    }

    return new ShapeModel({
      type,
      color: Random.color(),
      x,
      y,
      area,
      sides,
      radius: geometryRadius
    });
  }
}
