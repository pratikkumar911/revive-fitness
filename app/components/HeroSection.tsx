import type { RefObject } from "react";
import overviewPoster from "../../assets/thumbnail.png";
import type { Goal } from "./site-data";

export default function HeroSection({
  goal,
  stageRef,
  heroRef,
}: {
  goal: Goal | null;
  stageRef: RefObject<HTMLDivElement | null>;
  heroRef: RefObject<HTMLElement | null>;
}) {
  return (
    <div className="hero-stage" ref={stageRef}>
      <section className="hero" ref={heroRef}>
        <div className="wrap">
          <div className="hero-copy">
            <h1>Revive Fitness: {goal?.heading ?? "Train like it matters."}</h1>
            <p>{goal?.sub ?? "Open floor, real coaching, no gimmicks."}</p>
            <div className="hero-row">
              <a className="btn" href="#join">See membership plans</a>
              <a className="btn ghost" href="#ways">Explore programs</a>
            </div>
          </div>
          <video
            className="hero-video"
            controls
            preload="metadata"
            playsInline
            poster={overviewPoster.src}
            aria-label="Revive Fitness overview video"
          >
            <source src="/overview.mp4" type="video/mp4" />
            Your browser does not support video playback.
          </video>
        </div>
      </section>
    </div>
  );
}
