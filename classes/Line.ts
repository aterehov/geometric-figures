import Point from "./Point.js";
import type Segment from "./Segment.js";

class Line {
  #k: number;
  #b: number;
  #xshift: number;

  constructor(k: number, b: number, xshift: number = 0) {
    if (k == -Infinity) {
      k = Infinity;
    }
    if (k == Infinity) {
      b = 0;
    } else {
      xshift = 0;
    }
    this.#k = k;
    this.#b = b;
    this.#xshift = xshift;
  }

  public static fromSegment(s: Segment): Line {
    let k: number = (s.a.y - s.b.y) / (s.a.x - s.b.x);
    let b: number = s.a.y - k * s.a.x;
    let xshift: number = 0;
    if (k == -Infinity) {
      k = Infinity;
    }
    if (k == Infinity) {
      xshift = s.a.x;
      b = 0;
    }
    return new Line(k, b, xshift);
  }

  public get k() {
    return this.#k;
  }

  public get b() {
    return this.#b;
  }

  public get xshift() {
    return this.#xshift;
  }

  public equals(other: Line): boolean {
    return this.#k == other.#k && this.#b == other.#b && this.#xshift == other.#xshift;
  }

  public parallelTo(other: Line): boolean {
    return this.#k == other.#k;
  }

  public intersectionWith(l: Line): Point | Line | null {
    // let t: Line = Line.fromSegment(this);
    if (this.equals(l)) {
      return this;
    }
    if (this.parallelTo(l)) {
      return null;
    }
    const b: number = l.b - this.b;
    const k: number = this.k - l.k;
    const x: number = b / k;
    const y: number = l.k * x + l.b;
    return new Point(x, y);
  }

  public containsPoint(p: Point): boolean {
    return this.#k * p.x + this.#b == p.y;
  }

  public isPerpendicularTo(l: Line): boolean {
    if (l.#k == Infinity && this.#k == 0 || this.#k == Infinity && l.#k == 0) {
      return true;
    }
    return l.#k * this.#k == -1;
  }
}

export default Line;