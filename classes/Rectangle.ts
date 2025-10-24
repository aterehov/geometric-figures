// import type Arc from "./Arc.js";
import Figure from "./Figure.js";
import Line from "./Line.js";
import Point from "./Point.js";
import Segment from "./Segment.js";

class Rectangle extends Figure {
  // static #key = super.#getKey();
  public get area(): number {
    return (this._fragments[0] as Segment).length * (this._fragments[1] as Segment).length;
  }

  public static Builder = class
  // <T extends Rectangle>
  extends Figure.Builder {
    // #figure: Rectangle;
    declare figure: Rectangle;

    override create(key: number): Rectangle {
      return new Rectangle(key);
    }

    // constructor() {
    //   super();
    // }

    public override addFragment(fragment: Segment): this {
      if (this.figure._fragments.length == 4) {
        throw new Error("Rectange cannot have more than 4 sides");
      }
      // for (const pf of this.figure.fragments) {
      //   const i: Point | Segment | null = (pf as Segment).intersectionWith(fragment);
      //   if (!(i instanceof Point)) {
      //     throw new Error("")
      //   }
      // }
      for (let i = 0; i < this.figure._fragments.length; ++i) {
        const s: Segment = (this.figure._fragments[i] as Segment);
        const is: Point | Segment | null = s.intersectionWith(fragment);
        if (is instanceof Segment) {
          throw new Error("Segments in rectangle must intersect at a point");
        }
        if (is instanceof Point) {
          if (i != this.figure._fragments.length - 1) {
            if (!(this.figure._fragments.length == 3 && i == 0)) {
              throw new Error("Segment can only intersect with previous segment")
            } else if (!(is.equals(fragment.b) && is.equals(s.a))) {
              throw new Error("Last segment must finish at the start of the first segment");
            }
          } else if (!(is.equals(fragment.a) && is.equals(s.b))) {
            throw new Error("Segment must start at the end of previous segment");
          }
        }
      }
      if (this.figure._fragments.length > 0 
        && !Line
            .fromSegment(this.figure._fragments.at(-1) as Segment)
            .isPerpendicularTo(Line.fromSegment(fragment))) {
        throw new Error("Segment must be perpendicular to the previous one");
      }
      return super.addFragment(fragment);
    }

    public override build(): Rectangle {
      if (this.figure._fragments.length != 4) {
        throw new Error("Rectange should have 4 sides");
      }
      return (super.build() as Rectangle);
    }
  }
}

export default Rectangle;