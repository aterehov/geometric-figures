import Line from "./Line.js";
import Point from "./Point.js";

class Segment {
  #a: Point;
  #b: Point;

  constructor(a: Point, b: Point) {
    if (a.equals(b)) {
      throw new Error("Segment cannot be of zero length");
    }
    this.#a = a;
    this.#b = b;
  }

  public get a(): Point {
    return this.#a;
  }

  public get b(): Point {
    return this.#b;
  }

  public get reversed(): Segment {
    return new Segment(this.#b, this.#a);
  }

  public get length(): number {
    return ((this.#a.x - this.#b.x) ** 2 + (this.#a.y - this.#b.y) ** 2) ** 0.5;
  }

  public containsPoint(p: Point): boolean {
    const l: Line = Line.fromSegment(this);
    if (!l.containsPoint(p)) {
      return false;
    }
    return Math.min(this.#a.x, this.#b.x) <= p.x && p.x <= Math.max(this.#a.x, this.#b.x);
  }

  public equals(other: Segment): boolean {
    return this.#a.equals(other.a) && this.#b.equals(other.b)
      || this.#a.equals(other.b) && this.#b.equals(other.a);
  }

  public intersectionWith(l: Line | Segment): Point | Segment | null {
    if (l instanceof Line) {
      const t: Line = Line.fromSegment(this);
      const i: Point | Line | null = t.intersectionWith(l);
      if (i == null) {
        return null;
      }
      if (i instanceof Line) {
        return this;
      }
      if (this.containsPoint(i)) {
        return i;
      }
      return null;
    } else {
      if (this.equals(l)) {
        return this;
      }
      const i = this.intersectionWith(Line.fromSegment(l));
      if (i == null) {
        return null;
      }
      if (i instanceof Point) {
        if (l.containsPoint(i)) {
          return i;
        }
        return null;
      }
      if (this.containsPoint(l.a) && this.containsPoint(l.b)) {
        return l;
      }
      if (l.containsPoint(this.#a) && l.containsPoint(this.#b)) {
        return this;
      }
      if (this.containsPoint(l.a)) {
        if (l.containsPoint(this.#a)) {
          if (this.#a.equals(l.a)) {
            return this.#a;
          }
          return new Segment(this.#a, l.a);
        } else if (l.containsPoint(this.#b)) {
          if (this.#b.equals(l.a)) {
            return this.#b;
          }
          return new Segment(this.#b, l.a);
        }
      } else if (this.containsPoint(l.b)) {
        if (l.containsPoint(this.#a)) {
          if (this.#a.equals(l.b)) {
            return this.#a;
          }
          return new Segment(this.#a, l.b);
        } else if (l.containsPoint(this.#b)) {
          if (this.#b.equals(l.b)) {
            return this.#b;
          }
          return new Segment(this.#b, l.b);
        }
      }
      return null;
    }
  }
}

export default Segment;