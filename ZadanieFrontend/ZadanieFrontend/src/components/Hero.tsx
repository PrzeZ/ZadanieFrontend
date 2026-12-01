import { useEffect, useRef, useState, type PointerEvent } from "react";
import NavBar from "./NavBar";
import lamps from "../assets/lamps.png";
import "./Hero.css";

// Light size as a share of the hero width (500px on a 1920px design)
const lightSizeRatio = 500 / 1920;
const minLightSize = 180;
const maxLightSize = 500;

const getLightSize = (width: number) =>
  Math.min(maxLightSize, Math.max(minLightSize, width * lightSizeRatio));

function Hero() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [lightSize, setLightSize] = useState(maxLightSize);
  const [position, setPosition] = useState<{ x: number; y: number } | null>(
    null,
  );

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const observer = new ResizeObserver(([entry]) => {
      setLightSize(getLightSize(entry.contentRect.width));
    });
    observer.observe(container);
    return () => observer.disconnect();
  }, []);

  // Listens on the whole section so hovering the navbar (which overlays the image) keeps the light on
  const handlePointerMove = (e: PointerEvent<HTMLElement>) => {
    const container = containerRef.current;
    if (!container) return;
    const rect = container.getBoundingClientRect();
    setPosition({ x: e.clientX - rect.left, y: e.clientY - rect.top });
  };

  const offset = lightSize / 2;
  // Without a pointer, the light sits fully outside the image so the whole hero stays shadowed
  const { x, y } = position ?? { x: -lightSize, y: -lightSize };

  return (
    <section
      className="hero"
      onPointerMove={handlePointerMove}
      onPointerDown={handlePointerMove}
      onPointerLeave={() => setPosition(null)}
    >
      <NavBar />
      <div ref={containerRef} className="illuminated-item">
        <img
          className="block h-[70svh] w-full object-cover md:h-auto"
          src={lamps}
          alt="Lamps"
        />

        {/* Rendered before the flashlight so its shadow covers the title and the light reveals it */}
        <div className="absolute bottom-8 left-6 flex max-w-[90%] flex-col items-start text-white sm:bottom-12 sm:left-10 md:bottom-16 md:max-w-xl lg:bottom-24 lg:left-20 xl:left-30 xl:max-w-2xl">
          <span className="text-xs font-medium uppercase tracking-[0.12em] sm:text-sm">
            Bestsellery solux
          </span>
          <span className="m-0 text-3xl font-semibold leading-tight text-white sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl whitespace-nowrap">
            Kolor i forma w nowym świetle
          </span>
          <button
            type="button"
            className="mt-4 cursor-pointer rounded-full border-none bg-[#f2c12e] px-5 py-3 text-sm font-medium text-[#1a1a1a] transition-colors duration-200 hover:bg-[#e0ae17] focus-visible:outline-2 focus-visible:outline-offset-3 focus-visible:outline-white sm:mt-6 sm:px-6 sm:py-3.5 sm:text-base"
          >
            Sprawdź bestsellery
          </button>
        </div>

        <div
          className="flashlight"
          style={{
            width: lightSize,
            height: lightSize,
            top: y - offset,
            left: x - offset,
          }}
        />
      </div>

      <svg
        width="0"
        height="0"
        aria-hidden="true"
        style={{ position: "absolute" }}
      >
        <filter id="blur-filter">
          <feGaussianBlur stdDeviation={lightSize * 0.08} />
        </filter>
      </svg>
    </section>
  );
}

export default Hero;
