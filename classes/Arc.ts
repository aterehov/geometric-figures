import Circle from "./Circle.js";
import Line from "./Line.js";
import Point from "./Point.js";
import Segment from "./Segment.js";
import Triangle from "./Triangle.js";

class Arc {
  #circle: Circle;
  #a: Point;
  #b: Point;
  #c: Point;

  /**
   * @param circle - circle on which the arc lies
   * @param a - the starting arc point
   * @param b - the ending arc point
   * @param c - the point on the arc, through which it passes. Needed to determine whether to use a minor or major arc. Cannot be equal to a or b.
   */
  constructor(circle: Circle, a: Point, b: Point, c: Point) {
    if (a.equals(c) || b.equals(c)) {
      throw new Error("c cannot be equal to a or b");
    }
    if (!(circle.pointLiesOn(a) && circle.pointLiesOn(b) && circle.pointLiesOn(c))) {
      throw new Error("All points must lie on circle");
    }
    this.#circle = circle;
    this.#a = a;
    this.#b = b;
    this.#c = c;
  }

  public get circle(): Circle {
    return this.#circle;
  }

  public get a(): Point {
    return this.#a;
  }

  public get b(): Point {
    return this.#b;
  }

  public get segment(): Segment {
    return new Segment(this.#a, this.#b);
  }

  public get radiusToA(): Segment {
    return new Segment(this.#circle.center, this.#a);
  }

  public get radiusToB(): Segment {
    return new Segment(this.#circle.center, this.#b);
  }

  public get radiusToC(): Segment {
    return new Segment(this.#circle.center, this.#c);
  }

  public get isGreaterArc(): boolean {
    return this.segment.intersectionWith(this.radiusToC) == null;
  }
  /**
   * The point on the arc, through which it passes. 
   * Needed to determine whether to use a minor or major arc. 
   */
  public get c(): Point {
    return this.#c;
  }

  public get reversed(): Arc {
    return new Arc(this.#circle, this.#b, this.#a, this.#c);
  }

  public get length(): number {
    const t: Triangle = new Triangle.Builder()
      .addFragment(this.radiusToA)
      .addFragment(this.segment)
      .addFragment(this.radiusToB)
      .build();
    let angle: number = t.getOppositeAngle(this.segment);
    if (this.isGreaterArc) {
      angle = 2 * Math.PI - angle;
    }
    return this.#circle.length * angle / Math.PI / 2;
  }

  public equals(other: Arc): boolean {
    if (
      this.#circle.equals(other.#circle)
      && (
        this.#a.equals(other.#a)
        && this.#b.equals(other.#b)
        || this.#a.equals(other.#b)
        && this.#b.equals(other.#a)
      )
    ) {
      const l: Line = Line.fromSegment(new Segment(this.#a, this.#b));
      if (l.k == Infinity) {
        return (this.#c.x - l.xshift < 0 && other.#c.x - l.xshift < 0)
          || (this.#c.x - l.xshift > 0 && other.#c.x - l.xshift > 0);
      } else {
        const d1: number = this.#c.y - l.k * this.#c.x - l.b;
        const d2: number = other.#c.y - l.k * other.#c.x - l.b;
        return (d1 < 0 && d2 < 0) || (d1 > 0 && d2 > 0);
      }
    }
    return false;
  }
}

export default Arc;