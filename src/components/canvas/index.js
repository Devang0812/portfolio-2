import Earth from "./Earth";
import Ball from "./Ball";
import Computers from "./Computers";
import Stars from "./Stars";
import { withCanvasErrorBoundary } from "./CanvasErrorBoundary";

const EarthCanvas = withCanvasErrorBoundary(Earth, "Earth");
const BallCanvas = withCanvasErrorBoundary(Ball, "Ball");
const ComputersCanvas = withCanvasErrorBoundary(Computers, "Computers");
const StarsCanvas = withCanvasErrorBoundary(Stars, "Stars");

export { EarthCanvas, BallCanvas, ComputersCanvas, StarsCanvas };
