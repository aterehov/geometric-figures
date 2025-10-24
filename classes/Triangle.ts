import Figure from "./Figure.js";
import Line from "./Line.js";
import Point from "./Point.js";
import Segment from "./Segment.js";

class Triangle extends Figure {
  public get area(): number {
    return (this._fragments[0]! as Segment).length * this.getHeightTo(this._fragments[0] as Segment).length / 2;
  }

  public getOppositeAngle(s: Segment): number {
    const other: Segment[] = this.getOtherSides(s);
    return Math.acos((other[0]!.length ** 2 + other[1]!.length ** 2 - s.length ** 2) / other[0]!.length / other[1]!.length / 2);
  }

  protected getOtherSides(s: Segment): Segment[] {
    const i: number | null = this.getFragmentIndex(s);
    if (i == null) {
      throw new Error("No such segment in the triangle");
    }
    const arr: Segment[] = [];
    for (let x = 0; x < 3; ++x) {
      if (x == i) {
        continue;
      }
      arr.push((this._fragments[x]!) as Segment);
    }
    return arr;
  }

  public getHeightTo(s: Segment): Segment {
    // const i: number | null = this.getFragmentIndex(s);
    // if (i == null) {
    //   throw new Error("No such segment in the triangle");
    // }
    // const arr: Segment[] = [];
    // for (let x = 0; x < 3; ++x) {
    //   if (x == i) {
    //     continue;
    //   }
    //   arr.push((this._fragments[x]!) as Segment);
    // }
    const arr: Segment[] = this.getOtherSides(s);
    const p: Point = arr[0]!.intersectionWith(arr[1]!) as Point;
    let k: number;
    let b: number;
    let xshift: number;
    const l: Line = Line.fromSegment(s);
    if (l.k == Infinity) {
      k = 0;
    } else {
      k = -1 / l.k;
    }
    if (k != Infinity) {
      b = p.y - k * p.x;
      xshift = 0;
    } else {
      b = 0;
      xshift = p.x;
    }
    const p2: Point = l.intersectionWith(new Line(k, b, xshift)) as Point;
    return new Segment(p, p2);
  }

  public static Builder = class extends Figure.Builder {
    declare figure: Triangle;

    override create(key: number): Triangle {
      return new Triangle(key);
    }

    public override addFragment(fragment: Segment): this {
      if (this.figure._fragments.length == 3) {
        throw new Error("Triangle cannot have more than 3 sides");
      }
      for (let i = 0; i < this.figure._fragments.length; ++i) {
        const s: Segment = (this.figure._fragments[i] as Segment);
        const is: Point | Segment | null = s.intersectionWith(fragment);
        if (is instanceof Segment) {
          throw new Error("Segments in triangle must intersect at a point");
        }
        if (is instanceof Point) {
          if (i != this.figure._fragments.length - 1) {
            if (!(this.figure._fragments.length == 2 && i == 0)) {
              throw new Error("Segment can only intersect with previous segment")
            } else if (!(is.equals(fragment.b) && is.equals(s.a))) {
              throw new Error("Last segment must finish at the start of the first segment");
            }
          } else if (!(is.equals(fragment.a) && is.equals(s.b))) {
            throw new Error("Segment must start at the end of previous segment");
          }
        }
      }
      // if (!Line.fromSegment(this.figure._fragments.at(-1) as Segment).isPerpendicularTo(Line.fromSegment(fragment))) {
      //   throw new Error("Segment must be perpendicular to the previous one");
      // }
      return super.addFragment(fragment);
    }

    public override build(): Triangle {
      if (this.figure._fragments.length != 3) {
        throw new Error("Triangle should have 3 sides");
      }
      return (super.build() as Triangle);
    }
  }
}

export default Triangle;