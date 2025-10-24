import type Arc from "./Arc.js";
// import type Point from "./Point.js";
import type Segment from "./Segment.js";

class Figure {
  protected _fragments: (Segment | Arc)[] = [];

  protected static key: number = Math.random();

  constructor(key: number) {
    if (key != Figure.key) {
      throw new Error("Constructor is private");
    }
  }

  public getFragmentIndex(f: Segment | Arc): number | null {
    for (let i = 0; i < this._fragments.length; ++i) {
      if (!(this._fragments[i]! instanceof f.constructor)) {
        continue;
      }
      if ((this._fragments[i]!).equals(f as (Segment & Arc))) {
        return i;
      }
    }
    return null;
  }

  public get perimeter(): number {
    let p: number = 0;
    for (const f of this._fragments) {
      p += f.length;
    }
    return p;
  }

  public get fragments(): readonly (Segment | Arc)[] {
    return this._fragments;
  }

  public static Builder = class {
    figure: Figure;

    create(key: number): Figure {
      return new Figure(key);
    }

    constructor() {
      this.figure = this.create(Figure.key);
    }

    public addFragment(fragment: Segment | Arc): this {
      if (
        this.figure._fragments.length > 0
        && !this.figure._fragments.at(-1)!.b.equals(fragment.a)
      ) {
        if (this.figure._fragments.at(-1)!.b.equals(fragment.b)) {
          fragment = fragment.reversed;
        } else {
          throw new Error("This fragment is not connected to the previous fragment");
        }
      }
      this.figure._fragments.push(fragment);
      return this;
    }

    public build(): Figure {
      if (this.figure._fragments.length == 0) {
        throw new Error("Empty figure");
      }
      if (!this.figure._fragments.at(0)!.a.equals(this.figure._fragments.at(-1)!.b)) {
        throw new Error("Figure is not finished");
      }
      return this.figure;
    }
  }
}

export default Figure;