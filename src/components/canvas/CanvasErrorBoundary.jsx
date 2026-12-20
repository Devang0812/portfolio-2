import { Component } from "react";

class CanvasErrorBoundary extends Component {
  constructor(props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  componentDidCatch(error, info) {
    console.error(`3D canvas "${this.props.name}" failed to render:`, error, info?.componentStack);
  }

  render() {
    if (this.state.hasError) {
      return this.props.fallback ?? null;
    }
    return this.props.children;
  }
}

export const withCanvasErrorBoundary = (CanvasComponent, name, fallback = null) => {
  const Wrapped = (props) => (
    <CanvasErrorBoundary name={name} fallback={fallback}>
      <CanvasComponent {...props} />
    </CanvasErrorBoundary>
  );
  Wrapped.displayName = `WithCanvasErrorBoundary(${name})`;
  return Wrapped;
};

export default CanvasErrorBoundary;
