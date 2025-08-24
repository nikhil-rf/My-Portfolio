// import { Icon } from "@iconify/react/dist/iconify.js";
// import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
// import { projects } from "../constants";
// import { useRef, useState } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";
// import { div, overlay } from "three/tsl";
// import { X } from "lucide-react";

// const Works = () => {
//   const overlayRefs = useRef([]);
//   const previewRef  = useRef(null);
//   const [currentIndex, setCurrentIndex] = useState(null);
//   const text = `Featured projects that have been meticulously
//     crafted with passion to drive
//     results and impact.`;

//     const mouse = useRef({x:0, y:0})
//     const moveX = useRef(null);
//     const moveY = useRef(null);

//     useGSAP(() => {
//       moveX.current = gsap.quickTo( previewRef.current, "x", {
//         duration: 1.5,
//         ease: "power3.out",
//       });
//       moveY.current = gsap.quickTo( previewRef.current, "y", {
//         duration: 2,
//         ease: "power3.out",
//       });
//       gsap.from("#project", {
//       y: 100,
//       opacity: 0,
//       delay: 0.5,
//       duration: 1,
//       stagger: 0.3,
//       ease: "back.out",
//       scrollTrigger: {
//         trigger: "#project",
//       },
//     });
//     }, []);
//   const handleMouseEnter = (index) => {
//     if (window.innerWidth < 768) return;
//     setCurrentIndex(index);

//     const el = overlayRefs.current[index];
//     if (!el) return;

//     gsap.killTweensOf(el);
//     gsap.fromTo(
//       el,
//       {
//         clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
//       },
//       {
//         clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
//         duration: 0.15,
//         ease: "power2.out",
//       }
//     );

//     gsap.to( previewRef.current, {
//       opacity: 1,
//       scale: 1,
//       duration: 0.3,
//       ease: "power2.out",
//     });
//   };
//   const handleMouseLeave = (index) => {
//     if (window.innerWidth < 768) return;
//     setCurrentIndex(index);

//     const el = overlayRefs.current[index];
//     if (!el) return;

//     gsap.killTweensOf(el);
//     gsap.to(el, {
//       clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
//       duration: 0.2,
//       ease: "power2.in",
//     });

//     gsap.to( previewRef.current, {
//       opacity: 0,
//       scale: 0.95,
//       duration: 0.3,
//       ease: "power2.out",
//     });
//   };
//   const handleMouseMove = (e) => {
//     if(window.innerWidth < 768) return;
//     mouse.current.x =  e.clientX +24;
//     mouse.current.y =  e.clientY +24;
//     moveX.current(mouse.current.x);
//     moveX.current(mouse.current.y);

//   }

//   return (
//     <section id="work" className="flex flex-col min-h-screen">
//       <AnimatedHeaderSection
//         subTitle={"Logic meets Aesthetics, Seamlessly"}
//         title={"Works"}
//         text={text}
//         textColor={"text-black"}
//         withScrollTrigger={true}
//       />
//       <div className="relative flex flex-col font-light" onMouseMove={handleMouseMove}>
//         {projects.map((project, index) => (
//           <div
//             key={project.id}
//             id="project"
//             className="relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
//             onMouseEnter={() => handleMouseEnter(index)}
//             onMouseLeave={() => handleMouseLeave(index)}
//           >
//             {/* overlay */}
//             <div ref={(el) => {overlayRefs.current[index] = el;
//             }} className="absolute insert-0 hidden md:block duration-200 bg-black -z-10 clip-path"/>

//             {/* title */}
//             <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-white">
//               <h2 className="lg:text-[32px] text-[26px] leading-none">
//                 {project.name}
//               </h2>
//               <Icon icon="lucide:arrow-up-right" className="md:size-6 size-5" />
//             </div>

//             {/* divider */}
//             <div className="w-full h-0.5 bg-black/80" />

//             {/* framework */}
//             <div className="flex px-10 text-xs leading-loose uppercase transition-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
//               {project.frameworks.map((framework) => (
//                 <p
//                   key={framework.id}
//                   className="text-black transition-colors duration-500 md:group-hover:text-white"
//                 >
//                   {framework.name}
//                 </p>
//               ))}
//             </div>
//             {/* mobile preview images */}
//             <div className="relative flex items-center justify-center px-10 md:hidden h-[400px] ">
//               <img
//                 src={project.bgImage}
//                 alt={`${project.name}-bg-image`}
//                 className="object-cover w-full h-full rounded-md brightness-50"
//               />
//               <img
//                 src={project.name}
//                 alt={`${project.name}-image`}
//                 className="absolute bg-center px-14 rounded-xl"
//               />
//             </div>
//           </div>
//         ))}

//         {/* desktop Floating preview */}
//         <div ref={previewRef} className="fixed -top-2/6 left-0 z-50 overflow-hidden border-8 border-black pointer-events-none w-[960px] md:block hidden opacity-0">
//         {currentIndex !== null && (
//                     <img
//                       src={projects[currentIndex].image}
//                       alt="preview"
//                       className="object-cover w-full h-full"
//                     />
//                   )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Works;

// import { Icon } from "@iconify/react/dist/iconify.js";
// import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
// import { projects } from "../constants";
// import { useRef, useState } from "react";
// import gsap from "gsap";
// import { useGSAP } from "@gsap/react";

// const Works = () => {
//   const overlayRefs = useRef([]);
//   const previewRef = useRef(null);

//   const [currentIndex, setCurrentIndex] = useState(null);
//   const text = `Featured projects that have been meticulously
//     crafted with passion to drive
//     results and impact.`;

//   const mouse = useRef({ x: 0, y: 0 });
//   const moveX = useRef(null);
//   const moveY = useRef(null);

//   useGSAP(() => {
//     moveX.current = gsap.quickTo(previewRef.current, "x", {
//       duration: 1.5,
//       ease: "power3.out",
//     });
//     moveY.current = gsap.quickTo(previewRef.current, "y", {
//       duration: 2,
//       ease: "power3.out",
//     });

//     gsap.from("#project", {
//       y: 100,
//       opacity: 0,
//       delay: 0.5,
//       duration: 1,
//       stagger: 0.3,
//       ease: "back.out",
//       scrollTrigger: {
//         trigger: "#project",
//       },
//     });
//   }, []);

//   const handleMouseEnter = (index) => {
//     if (window.innerWidth < 768) return;
//     setCurrentIndex(index);

//     const el = overlayRefs.current[index];
//     if (!el) return;

//     gsap.killTweensOf(el);
//     gsap.fromTo(
//       el,
//       {
//         clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
//       },
//       {
//         clipPath: "polygon(0 0, 100% 0, 100% 100%, 0% 100%)",
//         duration: 0.15,
//         ease: "power2.out",
//       }
//     );

//     gsap.to(previewRef.current, {
//       opacity: 1,
//       scale: 1,
//       duration: 0.3,
//       ease: "power2.out",
//     });
//   };

//   const handleMouseLeave = (index) => {
//     if (window.innerWidth < 768) return;
//     setCurrentIndex(null);

//     const el = overlayRefs.current[index];
//     if (!el) return;

//     gsap.killTweensOf(el);
//     gsap.to(el, {
//       clipPath: "polygon(0 100%, 100% 100%, 100% 100%, 0 100%)",
//       duration: 0.2,
//       ease: "power2.in",
//     });

//     gsap.to(previewRef.current, {
//       opacity: 0,
//       scale: 0.95,
//       duration: 0.3,
//       ease: "power2.out",
//     });
//   };

//   const handleMouseMove = (e) => {
//     if (window.innerWidth < 768) return;
//     mouse.current.x = e.clientX + 24;
//     mouse.current.y = e.clientY + 24;
//     moveX.current(mouse.current.x);
//     moveY.current(mouse.current.y);
//   };

//   return (
//     <section id="work" className="flex flex-col min-h-screen">
//       <AnimatedHeaderSection
//         subTitle={"Logic meets Aesthetics, Seamlessly"}
//         title={"Works"}
//         text={text}
//         textColor={"text-black"}
//         withScrollTrigger={true}
//       />
//       <div
//         className="relative flex flex-col font-light"
//         onMouseMove={handleMouseMove}
//       >
//         {projects.map((project, index) => (
//           <div
//             key={project.id}
//             id="project"
//             className="relative flex flex-col gap-1 py-5 cursor-pointer group md:gap-0"
//             onMouseEnter={() => handleMouseEnter(index)}
//             onMouseLeave={() => handleMouseLeave(index)}
//           >
//             {/* overlay */}
//             <div
//               ref={(el) => {
//                 overlayRefs.current[index] = el;
//               }}
//               className="absolute inset-0 hidden md:block duration-200 bg-black -z-10 clip-path"
//             />

//             {/* title */}
//             <div className="flex justify-between px-10 text-black transition-all duration-500 md:group-hover:px-12 md:group-hover:text-white">
//               <h2 className="lg:text-[32px] text-[26px] leading-none">
//                 {project.name}
//               </h2>
//               <Icon icon="lucide:arrow-up-right" className="md:size-6 size-5" />
//             </div>
//             {/* divider */}
//             <div className="w-full h-0.5 bg-black/80" />
//             {/* framework */}
//             <div className="flex px-10 text-xs leading-loose uppercase transtion-all duration-500 md:text-sm gap-x-5 md:group-hover:px-12">
//               {project.frameworks.map((framework) => (
//                 <p
//                   key={framework.id}
//                   className="text-black transition-colors duration-500 md:group-hover:text-white"
//                 >
//                   {framework.name}
//                 </p>
//               ))}
//             </div>
//             {/* mobile preview image */}
//             <div className="relative flex items-center justify-center px-10 md:hidden h-[400px]">
//               <img
//                 src={project.bgImage}
//                 alt={`${project.name}-bg-image`}
//                 className="object-cover w-full h-full rounded-md brightness-50"
//               />
//               <img
//                 src={project.image}
//                 alt={`${project.name}-image`}
//                 className="absolute bg-center px-14 rounded-xl"
//               />
//             </div>
//           </div>
//         ))}
//         {/* desktop Flaoting preview image */}
//         <div
//           ref={previewRef}
//           className="fixed -top-2/6 left-0 z-50 overflow-hidden border-8 border-black pointer-events-none w-[960px] md:block hidden opacity-0"
//         >
//           {currentIndex !== null && (
//             <img
//               src={projects[currentIndex].image}
//               alt="preview"
//               className="object-cover w-full h-full"
//             />
//           )}
//         </div>
//       </div>
//     </section>
//   );
// };

// export default Works;

import { Icon } from "@iconify/react/dist/iconify.js";
import AnimatedHeaderSection from "../components/AnimatedHeaderSection";
import { projects } from "../constants";
import { useRef } from "react";
import { useMotionValue, motion, useSpring, useTransform } from "framer-motion";
import { FiArrowRight } from "react-icons/fi";

const Works = () => {
  const text = `Featured projects that have been meticulously
    crafted with passion to drive
    results and impact.`;

  return (
    <section id="work" className="flex flex-col min-h-screen">
      <AnimatedHeaderSection
        subTitle={"Logic meets Aesthetics, Seamlessly"}
        title={"Works"}
        text={text}
        textColor={"text-black"}
        withScrollTrigger={true}
      />
      <div className="relative flex flex-col font-light">
        {projects.map((project) => (
          <HoverProject
            key={project.id}
            heading={project.name}
            subheading={project.frameworks.map((f) => f.name).join(" • ")}
            imgSrc={project.image}
            href="#"
          />
        ))}
      </div>
    </section>
  );
};

const HoverProject = ({ heading, subheading, imgSrc, href }) => {
  const ref = useRef(null);

  const x = useMotionValue(0);
  const y = useMotionValue(0);

  const mouseXSpring = useSpring(x);
  const mouseYSpring = useSpring(y);

  const top = useTransform(mouseYSpring, [0.5, -0.5], ["40%", "60%"]);
  const left = useTransform(mouseXSpring, [0.5, -0.5], ["60%", "70%"]);

  const handleMouseMove = (e) => {
    const rect = ref.current.getBoundingClientRect();
    const width = rect.width;
    const height = rect.height;

    const mouseX = e.clientX - rect.left;
    const mouseY = e.clientY - rect.top;

    const xPct = mouseX / width - 0.5;
    const yPct = mouseY / height - 0.5;

    x.set(xPct);
    y.set(yPct);
  };

  return (
    <motion.a
      href={href}
      ref={ref}
      onMouseMove={handleMouseMove}
      initial="initial"
      whileHover="whileHover"
      className="group relative flex flex-col md:flex-row 
                 items-start md:items-center justify-between 
                 border-b border-neutral-300 
                 px-6 md:px-12 py-6 md:py-8 
                 transition-colors duration-500 
                 hover:bg-black"
    >
      <div className="w-full md:w-auto">
        {/* Animated heading */}
        <motion.span
          variants={{
            initial: { x: 0 },
            whileHover: { x: -16 },
          }}
          transition={{
            type: "spring",
            staggerChildren: 0.075,
            delayChildren: 0.25,
          }}
          className="relative z-10 block text-2xl md:text-4xl font-bold text-neutral-800 
                     transition-colors duration-500 group-hover:text-white"
        >
          {heading.split(" ").map((word, i) => (
            <motion.span
              key={i}
              variants={{
                initial: { x: 0 },
                whileHover: { x: 16 },
              }}
              transition={{ type: "spring" }}
              className="inline-block mr-2"
            >
              {word}
            </motion.span>
          ))}
        </motion.span>

        {/* subheading */}
        <span
          className="relative z-10 mt-2 block text-sm text-neutral-500 
                        transition-colors duration-500 group-hover:text-gray-300"
        >
          {subheading}
        </span>

        {/* Static image for mobile */}
        <div className="flex justify-center md:hidden">
          <img
            src={imgSrc}
            alt={heading}
            className="mt-6 h-full w-full max-w-xs object-cover rounded-xl p-2 bg-white shadow-md"
          />
        </div>
      </div>

      {/* floating image (desktop only) */}
      <motion.img
        style={{
          top,
          left,
          translateX: "-50%",
          translateY: "-50%",
        }}
        variants={{
          initial: { scale: 0, rotate: "-12.5deg" },
          whileHover: { scale: 1, rotate: "12.5deg" },
        }}
        transition={{ type: "spring" }}
        src={imgSrc}
        alt={heading}
        className="absolute z-0 hidden md:block h-48 w-64 rounded-lg object-cover"
      />

      {/* arrow */}
      <motion.div
        variants={{
          initial: { x: "25%", opacity: 0 },
          whileHover: { x: "0%", opacity: 1 },
        }}
        transition={{ type: "spring" }}
        className="relative z-10 mt-6 md:mt-0 p-2 md:p-4 self-center md:self-auto"
      >
        <Icon
          icon="lucide:arrow-up-right"
          className="text-2xl md:text-3xl text-black md:text-white group-hover:text-white"
        />
      </motion.div>
    </motion.a>
  );
};

export default Works;
