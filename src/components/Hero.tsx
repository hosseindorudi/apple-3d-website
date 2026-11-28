import { useEffect, useRef } from "react";

const Hero = () => {
  const videoRef = useRef<HTMLVideoElement>(null);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    let animationFrame: number;
    let reverse = false;

    // video.playbackRate = 1.5;

    const handleEnded = () => {
      reverse = true;

      const reverseVideo = () => {
        if (!video) return;

        if (video.currentTime <= 0.05) {
          reverse = false;
          video.currentTime = 0;
          video.play();
          return;
        }

        video.currentTime -= 0.05;
        animationFrame = requestAnimationFrame(reverseVideo);
      };

      reverseVideo();
    };

    video.addEventListener("ended", handleEnded);

    return () => {
      video.removeEventListener("ended", handleEnded);
      cancelAnimationFrame(animationFrame);
    };
  }, []);

  return (
    <section id="hero">
      <div>
        <h1>MacBook pro</h1>
        <img src="/title.png" alt="MacBook Title" />
      </div>

      <video ref={videoRef} src="/videos/hero.mp4" autoPlay muted playsInline />

      <button>Buy</button>
      <p>From $1599 or $133/mo for 12 months</p>
    </section>
  );
};

export default Hero;
