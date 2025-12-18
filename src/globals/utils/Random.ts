export class Random {
  static int(min: number, max: number): number {
    return Math.floor(Math.random() * (max - min + 1)) + min;
  }

  static float(min: number, max: number): number {
    return Math.random() * (max - min) + min;
  }

  static range(min: number, max: number): number {
    return Random.float(min, max);
  }

  static pick<T>(arr: readonly T[]): T {
    return arr[Math.floor(Math.random() * arr.length)];
  }

  static color(): number {
    return Math.floor(Math.random() * 0xffffff);
  }

  static bool(): boolean {
    return Math.random() > 0.5;
  }

  static sign(): number {
    return Math.random() > 0.5 ? 1 : -1;
  }

  static position(
    minX: number,
    maxX: number,
    minY: number,
    maxY: number
  ) {
    return {
      x: Random.range(minX, maxX),
      y: Random.range(minY, maxY)
    };
  }
}
