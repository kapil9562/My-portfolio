import { useEffect } from "react";

export default function FluidCursor() {
  useEffect(() => {
    if (document.querySelector('script[data-fluid-cursor="true"]')) return;

    const script = document.createElement("script");
    script.src = "/fluid.js";
    script.async = true;
    script.dataset.fluidCursor = "true";

    document.body.appendChild(script);
  }, []);

  return (
    <canvas
      id="fluid-canvas"
      className="fixed inset-0 z-0 w-full h-full pointer-events-none"
    />
  );
}