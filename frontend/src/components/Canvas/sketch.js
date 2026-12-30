import { useBodiesStore } from "../../stores/bodies.store";

const MAX_PREDICTION_SECONDS = 0.3;

export function sketch(p) {
  p.setup = async () => {
    p.createCanvas(p.width, p.height);
  };

  p.draw = () => {
    p.clear();

    p.noStroke();
    const { bodies, receivedAt } = useBodiesStore.getState();
    const elapsed = Math.min(
      (performance.now() - receivedAt) / 1000,
      MAX_PREDICTION_SECONDS,
    );
    for (let body of bodies) {
      p.fill(body.color);
      p.circle(
        body.position.x + body.velocity.x * elapsed,
        body.position.y + body.velocity.y * elapsed,
        body.diameter,
      );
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
