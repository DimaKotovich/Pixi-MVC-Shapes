import { ShapeDefinition, ShapeType } from "./types";

export class ShapeConstans {
    public static BASE_RADIUS: number[] = [30, 60];

    public static X_RANGE: number[] = [50, 850];
    public static Y_RANGE: number[] = [-40, -80];

    public static SHAPES_TYPES: {
        [K in ShapeType]: ShapeDefinition<K>;
    } = { 
        triangle:  {
            type: 'triangle',
            sides: [3]
        },    
        square: {
            type: 'square',
            sides: [4]
        },
        pentagon: {
            type: 'pentagon',
            sides: [5]
        },
        hexagon: {
            type: 'hexagon',
            sides: [6]
        },
        circle: {
            type: 'circle',
            sides: [0]
        },
        ellipse: {
            type: 'ellipse',
            sides: [0]
        },
        random: {
            type: 'random',
            sides: [3, 8]
        }
    }
}

export class UIControllerConstans {
    public static SPAWN_VALUE_ID: string = 'spawnValue';
    public static SPAWN_BUTTON_PLUS_ID: string = 'spawnPlus';
    public static SPAWN_BUTTON_MINUS_ID: string = 'spawnMinus';

    public static GRAVITY_VALUE_ID: string = 'gravityValue';
    public static GRAVITY_BUTTON_PLUS_ID: string = 'gravityPlus';
    public static GRAVITY_BUTTON_MINUS_ID: string = 'gravityMinus';

    public static STORE_COUNT_ID: string = 'count';
    public static TOTAL_AREA_COUNT_ID: string = 'area';

    public static GRAVITY_STEP: number = 20;
    public static SPAWN_STEP: number = 1;
    public static SPAWN_MIN_VALUE: number = 0;
}

export class GravityControllerConstans {
    public static FPS_VALUE: number = 60;
    public static Y_DISPLACEMENT: number = 50;
}

export class ShapeControllerConstans {
    public static SHAPE_INTERVAL: number = 1;
}