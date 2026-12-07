
import React from "react";
import cyberBg from "../../assets/cyber-bg.webp";

export function HeroImage() {
  return (
    <div className="w-full flex justify-center items-center">
      <img
        className="w-full max-w-207.25 h-auto object-contain block"
        src={cyberBg}
        alt="Cyber background"
        onError={() => console.error("Hero image failed to load")}
      />
    </div>
  );
}
