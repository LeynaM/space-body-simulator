import { useBodiesStore } from "../../stores/bodies.store";

export function sketch(p) {
  p.setup = async () => {
    p.createCanvas(p.width, p.height);
  };

  p.draw = () => {
    p.clear();

    p.noStroke();
    for (let body of useBodiesStore.getState().bodies) {
      p.fill(body.color);
      p.circle(body.position.x, body.position.y, body.diameter);
    }
  };

  p.mousePressed = () => {
    if (p.mouseY >= 0 && p.mouseY <= p.height) {
      const position = { x: p.mouseX, y: p.mouseY };
      const velocity = {
        x: (Math.random() - 0.5) * 100,
        y: (Math.random() - 0.5) * 100,
      };
      useBodiesStore.getState().createBody({ position, velocity });
    }
  };
}
