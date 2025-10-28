import React from "react";
import clientDatabiz from "../assets/client-databiz.svg";
import clientAudiophile from "../assets/client-audiophile.svg";
import clientMeet from "../assets/client-meet.svg";
import clientMaker from "../assets/client-maker.svg";

const clients = [
  { name: "Databiz", img: clientDatabiz },
  { name: "Audiophile", img: clientAudiophile },
  { name: "Meet", img: clientMeet },
  { name: "Maker", img: clientMaker },
];

export default function Carousel() {
  return (
    <div className="overflow-hidden relative w-full">
      <div className="flex animate-marquee gap-8">
        {[...clients,].map((client, i) => (
          <img
            key={i}
            src={client.img}
            alt={client.name}
            className="h-12 opacity-70 hover:opacity-100 transition"
          />
        ))}
      </div>

      {/* Tailwind custom animation */}
      <style>
        {`
          @keyframes marquee {
            0% { transform: translateX(0); }
            100% { transform: translateX(-50%); }
          }
          .animate-marquee {
            display: flex;
            width: max-content;
            animation: marquee 20s linear infinite;
          }
        `}
      </style>
    </div>
  );
}
