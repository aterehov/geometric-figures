// export const test = function() {
//   console.log("TEST MESSAGE");
// }

import Arc from "./classes/Arc.js";
import Circle from "./classes/Circle.js";
import Figure from "./classes/Figure.js";
import Line from "./classes/Line.js";
import Point from "./classes/Point.js";
import Rectangle from "./classes/Rectangle.js";
import Segment from "./classes/Segment.js";
import Triangle from "./classes/Triangle.js";

const e = {
  test: function() {
    console.log("TEST MESSAGE");
  },
  Arc: Arc,
  Circle: Circle,
  Figure: Figure,
  Point: Point,
  Rectangle: Rectangle,
  Segment: Segment,
  Line: Line,
  Triangle: Triangle
};

export default e;