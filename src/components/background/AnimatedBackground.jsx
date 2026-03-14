import { useEffect, useState } from "react";
import Particles, { initParticlesEngine } from "@tsparticles/react";
import { loadSlim } from "tsparticles-slim";

const particleOptions = {
  background: {
    color: {
      value: "transparent",
    },
  },
  fullScreen: {
    enable: false,
  },
  detectRetina: true,
  fpsLimit: 60,
  particles: {
    number: {
      value: 52,
      density: {
        enable: true,
        area: 900,
      },
    },
    color: {
      value: ["#d6b171", "#f1dfbe", "#8b6a43"],
    },
    links: {
      enable: true,
      distance: 145,
      color: "#5a4630",
      opacity: 0.22,
      width: 1,
    },
    move: {
      enable: true,
      direction: "none",
      speed: 0.7,
      outModes: {
        default: "out",
      },
    },
    opacity: {
      value: {
        min: 0.18,
        max: 0.42,
      },
    },
    shape: {
      type: "circle",
    },
    size: {
      value: {
        min: 1,
        max: 3.5,
      },
    },
  },
  interactivity: {
    events: {
      onHover: {
        enable: true,
        mode: "grab",
      },
      resize: {
        enable: true,
      },
    },
    modes: {
      grab: {
        distance: 150,
        links: {
          opacity: 0.65,
        },
      },
    },
  },
};

export const AnimatedBackground = () => {
  const [isReady, setIsReady] = useState(false);

  useEffect(() => {
    initParticlesEngine(async (engine) => {
      await loadSlim(engine);
    }).then(() => {
      setIsReady(true);
    });
  }, []);

  if (!isReady) {
    return null;
  }

  return (
    <div className="background-layer" aria-hidden="true">
      <div className="background-gradient"></div>
      <div className="background-glow background-glow-left"></div>
      <div className="background-glow background-glow-right"></div>
      <Particles className="background-particles" options={particleOptions} />
    </div>
  );
};
