import { useGSAP } from "@gsap/react";
import gsap from "gsap";
import React from "react";
import { useMediaQuery } from "react-responsive";

const Showcase = () => {
  // Match Tailwind's lg breakpoint, which hides the content before its reveal.
  const isDesktop = useMediaQuery({ query: "(min-width: 64rem)" });

  useGSAP(() => {
    if (!isDesktop) return;

    const mask = document.querySelector<HTMLElement>("#showcase .mask img");
    const content = document.querySelector<HTMLElement>("#showcase .content");
    if (!mask || !content) return;

    const maskStyle = mask.style.cssText;
    const contentStyle = content.style.cssText;
    const timeline = gsap.timeline({
      scrollTrigger: {
        trigger: "#showcase",
        start: "top top",
        end: "bottom top",
        scrub: true,
        pin: true,
      },
    });

    timeline
      .to(mask, { transform: "scale(1.1)", parseTransform: true })
      .to(content, { opacity: 1, y: 0, ease: "power1.in", parseTransform: true });

    return () => {
      // ScrollTrigger can render the tweens during pin teardown.
      mask.style.cssText = maskStyle;
      content.style.cssText = contentStyle;
    };
  }, { dependencies: [isDesktop], revertOnUpdate: true });
  return (
    <section id="showcase">
      <div className="media">
        <video src="/videos/game.mp4" loop muted autoPlay playsInline />
        <div className="mask">
          <img src="/mask-logo.svg" alt="" />
        </div>
      </div>

      <div className="content">
        <div className="wrapper">
          <div className="lg:max-w-md">
            <h2>Rocket Chip</h2>
            <div className="space-y-5 mt-7 pe-10">
              <p>
                Introducing{" "}
                <span>M4, the next generation of Apple silicon</span>. M4 powers
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id,
                laudantium totam? Nam, a beatae illum expedita veritatis ipsam
                exercitationem, laudantium vitae corporis labore architecto
                deserunt? Culpa eum cupiditate excepturi aliquid.
              </p>
              <p>
                Lorem ipsum dolor sit, amet consectetur adipisicing elit. Id,
                laudantium totam? Nam, a beatae illum expedita veritatis ipsam
                exercitationem, laudantium vitae corporis labore architecto
                deserunt? Culpa eum cupiditate excepturi aliquid.
              </p>
              <p className="text-primary">learn more about apple</p>
            </div>
          </div>
          <div className="max-w-3xs space-y-14">
            <div className="space-y-2">
              <p>Up to</p>
              <h3>4x faster</h3>
              <p>pro rendering prformance</p>
            </div>
            <div className="space-y-2">
              <p>Up to</p>
              <h3>1.5x faster</h3>
              <p>CPU rendering prformance</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Showcase;
