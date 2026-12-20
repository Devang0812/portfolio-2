import Earth from "./Earth";
import Ball from "./Ball";
import Computers from "./Computers";
import Stars from "./Stars";
import { withCanvasErrorBoundary } from "./CanvasErrorBoundary";
import CanvasFallbackImage from "./CanvasFallbackImage";
import computersFallback from "../../assets/fallback/computers.png";
import earthFallback from "../../assets/fallback/earth.png";

const EarthCanvas = withCanvasErrorBoundary(
  Earth,
  "Earth",
  <CanvasFallbackImage src={earthFallback} alt="Illustration of planet Earth" />
);
const BallCanvas = withCanvasErrorBoundary(Ball, "Ball");
const ComputersCanvas = withCanvasErrorBoundary(
  Computers,
  "Computers",
  <CanvasFallbackImage
    src={computersFallback}
    alt="Developer desk setup with a monitor showing code and an RGB gaming PC"
  />
);
const StarsCanvas = withCanvasErrorBoundary(Stars, "Stars");

export { EarthCanvas, BallCanvas, ComputersCanvas, StarsCanvas };
