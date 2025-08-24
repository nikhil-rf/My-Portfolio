import { useRef } from "react";
import Marquee from "../components/Marquee";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";

const ContactSummary = () => {
  const containerRef = useRef(null);
  const textRef = useRef(null);
  
  const items = [
    "Innovation",
    "Precision",
    "Trust",
    "Collaboration",
    "Excellence",
  ];
  
  const items2 = [
    "contact us",
    "contact us",
    "contact us",
    "contact us",
    "contact us",
  ];

  useGSAP(() => {
    // Remove the pinning and create smooth scroll animations instead
    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top bottom",
        end: "bottom top",
        scrub: 1,
        markers: false,
      },
    });

    // Optional: Add subtle parallax effect to the text
    tl.to(textRef.current, {
      y: -50,
      opacity: 1,
      ease: "none",
    });

    // Optional: Add fade in/out effect as section enters/exits viewport
    gsap.fromTo(containerRef.current, 
      { 
        opacity: 0.8,
      },
      {
        opacity: 1,
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top 80%",
          end: "top 20%",
          scrub: true,
        },
      }
    );
  }, []);

  return (
    <section
      ref={containerRef}
      className="flex flex-col items-center justify-between min-h-screen gap-12 mt-16"
    >
      <Marquee items={items} />
      <div 
        ref={textRef}
        className="overflow-hidden font-light text-center contact-text-responsive"
      >
        <p>
          " Let's build a <br />
          <span className="font-normal">memorable</span> &{" "}
          <span className="italic">inspiring</span> <br />
          web application <span className="text-gold">together</span> "
        </p>
      </div>
      <Marquee
        items={items2}
        reverse={true}
        className="text-black bg-transparent border-y-2"
        iconClassName="stroke-gold stroke-2 text-primary"
        // icon="material-symbols-light:square"
      />
    </section>
  );
};

export default ContactSummary;