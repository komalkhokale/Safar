"use client";

import { partnerLogos, SliderContext } from "@/data/common/slider";

interface PartnerLogosSliderProps {
  context: SliderContext;
  title?: string;           
  showAndMore?: boolean;    
  speed?: number;          
}

export default function PartnerLogosSlider({
  context,
  title = " All in one place",
  speed = 30,
}: PartnerLogosSliderProps) {
  const logos = partnerLogos[context];

  // Duplicate array for seamless infinite loop
  const duplicated = [...logos, ...logos, ...logos];

  return (
    <section className="w-full py-10 text-center overflow-hidden">

      {/* Title */}
      {title && (
        <p className="text-xl font-semibold text-gray-800 mb-6">{title}</p>
      )}

      {/* Slider wrapper — overflow hidden clips the scrolling logos */}
      <div
        className="relative w-full overflow-hidden"
        style={{
          maskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
          WebkitMaskImage: "linear-gradient(to right, transparent, black 10%, black 90%, transparent)",
        }}
      >
        {/* Scrolling track */}
        <div
          className="flex items-center gap-10 w-max"
          style={{
            animation: `marquee ${speed}s linear infinite`,
          }}
          onMouseEnter={(e) => (e.currentTarget.style.animationPlayState = "paused")}
          onMouseLeave={(e) => (e.currentTarget.style.animationPlayState = "running")}
        >
          {duplicated.map((logo, index) => (
            <div
              key={`${logo.id}-${index}`}
              className="flex items-center justify-center flex-shrink-0 grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
            >
              <img
                src={logo.image}
                alt={logo.name}
                className="h-8 w-auto object-contain max-w-[120px]"
                onError={(e) => {
                  // Image load fail झाल्यास fallback text दाखवतो
                  const target = e.currentTarget;
                  target.style.display = "none";
                  if (target.nextSibling) return;
                  const span = document.createElement("span");
                  span.textContent = logo.name;
                  span.className = "text-sm font-bold text-gray-500";
                  target.parentNode?.appendChild(span);
                }}
              />
            </div>
          ))}

         
          
        </div>
      </div>
    </section>
  );
}