import { useRef } from "react";
import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import { useMediaQuery } from "react-responsive";
import { performanceImages, performanceImgPositions } from "../constants";

const Performance = () => {
  const isMobile = useMediaQuery({ query: "(max-width: 1024px)" });
  const sectionRef = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const sectionEl = sectionRef.current;
      if (!sectionEl) return;

      // Text Animation
      gsap.fromTo(
        ".content p",
        { opacity: 0, y: 10 },
        {
          opacity: 1,
          y: 0,
          ease: "power1.out",
          scrollTrigger: {
            trigger: ".content p",
            start: "top bottom",
            end: "top center",
            scrub: true,
            invalidateOnRefresh: true,
          },
        },
      );

      if (isMobile) return;

      // Image Positioning Timeline
      const tl = gsap.timeline({
        defaults: { duration: 2, ease: "power1.inOut", overwrite: "auto" },
        scrollTrigger: {
          trigger: sectionEl,
          start: "top bottom",
          end: "center center",
          scrub: 1,
          invalidateOnRefresh: true,
        },
      });

      // Position Each Performance Image
      performanceImgPositions.forEach((item) => {
        if (item.id === "p5") return;

        const selector = `.${item.id}`;
        const vars: gsap.TweenVars = {};

        if (typeof item.left === "number") vars.left = `${item.left}%`;
        if (typeof item.right === "number") vars.right = `${item.right}%`;
        if (typeof item.bottom === "number") vars.bottom = `${item.bottom}%`;

        tl.to(selector, vars, 0);
      });
    },
    { scope: sectionRef, dependencies: [isMobile] },
  );

  return (
    <section id="performance" ref={sectionRef}>
      <h2>Next Level Graphic Performance Game On.</h2>
      <div className="wrapper">
        {performanceImages.map((img) => (
          <img src={img.src} key={img.id} alt={img.id} className={img.id} />
        ))}
      </div>
      <div className="content">
        <p>
          Lorem ipsum dolor, sit amet consectetur adipisicing elit. Omnis
          distinctio voluptatibus temporibus delectus necessitatibus dolores,
          accusamus atque,{" "}
          <span className="text-white">
            quis eos aperiam neque at dignissimos dolorem beatae porro officia
            deserunt, cumque dolor
          </span>{" "}
          . Perferendis maiores dolores fugit a veritatis cum repellendus,
          perspiciatis ut.
        </p>
      </div>
    </section>
  );
};

export default Performance;
