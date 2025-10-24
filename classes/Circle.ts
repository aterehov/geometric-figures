import Line from "./Line.js";
import Point from "./Point.js";
import Segment from "./Segment.js";

class Circle {
  #center: Point;
  #radius: number;

  constructor(center: Point, radius: number) {
    this.#center = center;
    this.#radius = radius;
  }

  public get center(): Point {
    return this.#center;
  }

  public get radius(): number {
    return this.#radius;
  }

  public get diameter(): number {
    return this.#radius * 2;
  }

  public get length(): number {
    return Math.PI * this.diameter;
  }

  public get area(): number {
    return Math.PI * this.#radius ** 2;
  }

  public pointLiesOn(p: Point): boolean {
    return (p.x - this.#center.x) ** 2 + (p.y - this.#center.y) ** 2 - this.#radius ** 2 <= Number.EPSILON;
  }

  public pointLiesIn(p: Point): boolean {
    return (p.x - this.#center.x) ** 2 + (p.y - this.#center.y) ** 2 <= this.#radius ** 2;
  }

  public segmentLiesOn(s: Segment): boolean {
    return this.pointLiesOn(s.a) && this.pointLiesOn(s.b);
  }

  public segmentLiesIn(s: Segment): boolean {
    return this.pointLiesIn(s.a) && this.pointLiesIn(s.b);
  }

  public segmentIsRadius(s: Segment): boolean {
    return s.a.equals(this.#center) && this.pointLiesOn(s.b)
      || s.b.equals(this.#center) && this.pointLiesOn(s.a);
  }

  public segmentIsDiameter(s: Segment): boolean {
    return this.segmentLiesOn(s) && s.length == this.diameter;
  }

  public intersectionWith(l: Line | Segment): Segment | Point | null {
    if (l instanceof Line) {
      // (p.x - this.#center.x) ** 2 + (p.y - this.#center.y) ** 2 == this.#radius ** 2
      // k * x + b == y
      // px**2 - 2pxcx + cx**2 + (kpx + b)**2 - 2(kpx + b)cx + cx**2 == rad**2
      // px**2 - 2pxcx + cx**2 + (k**2*px**2 + 2kbpx + b**2) - 2kpxcx - 2bcx + cx**2 - rad**2 = 0
      // (1 - k**2)px**2 + (-2cx + 2kb -2kcx)px + (cx**2 + b**2 - 2bcx + cx**2 - rad**2) = 0
      // 
      // FOR VERTICALS
      // py**2 - 2cypy + (cy**2 + px**2 - 2pxcx + cx**2 - rad**2) == 0
      let x1: number;
      let x2: number;
      let y1: number;
      let y2: number;
      let a: number;
      let b: number;
      let c: number;
      // let d: number;
      if (l.k == Infinity) {
        a = 1;
        b = -2 * this.#center.y;
        c = this.#center.y ** 2 
          + l.xshift ** 2 
          - 2 * l.xshift * this.#center.x 
          + this.#center.x ** 2 
          - this.#radius ** 2;
        // d = b ** 2 - 4 * a * c;
      } else {
        a = 1 - l.k ** 2;
        b = -2 * this.#center.x 
          + 2 * l.k * l.b 
          - 2 * l.k * this.#center.x;
        c = this.#center.x ** 2
          + l.b ** 2
          - 2 * l.b * this.#center.x
          + this.#center.x ** 2
          - this.#radius ** 2;
        // d = b ** 2 - 4 * a * c;
      }
      const d: number = b ** 2 - 4 * a * c;
      if (d < 0) {
        return null;
      }
      if (l.k == Infinity) {
        y1 = (-b + d ** 0.5) / a / 2;
        y2 = (-b - d ** 0.5) / a / 2;
        x1 = l.xshift;
        x2 = l.xshift;
      } else {
        x1 = (-b + d ** 0.5) / a / 2;
        x2 = (-b - d ** 0.5) / a / 2;
        y1 = l.k * x1 + l.b;
        y2 = l.k * x2 + l.b;
      }
      const p1: Point = new Point(x1, y1);
      const p2: Point = new Point(x2, y2);
      if (p1.equals(p2)) {
        return p1;
      }
      return new Segment(p1, p2);
    } else {
      const i: Segment | Point | null = this.intersectionWith(Line.fromSegment(l));
      if (i == null) {
        return null;
      }
      if (i instanceof Point) {
        if (l.containsPoint(i)) {
          return i;
        }
        return null;
      }
      return l.intersectionWith(i);
    }
  }

  public equals(other: Circle): boolean {
    return this.#center.equals(other.#center) && this.#radius == other.#radius;
  }
}

export default Circle;