import { lazy, Suspense, useEffect, useLayoutEffect, useRef, useState, } from "react";
import gsap from "gsap";
import "./Hero.css";

const Hero3D = lazy(() => import("./Hero3D"));


function Hero() {
  const heroRef = useRef(null);
  const [show3D, setShow3D] = useState(false);

useEffect(() => {
  const timer = setTimeout(() => {
    setShow3D(true);
  }, 800);

  return () => clearTimeout(timer);
}, []);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        defaults: {
          ease: "power3.out",
        },
      });

      tl.from(".hero-tag", {
        opacity: 0,
        y: 25,
        duration: 0.8,
      })
      .from(".hero h1", {
        opacity: 0,
        y: 70,
        duration: 1,
      }, "-=0.4")
      .from(".hero-description", {
        opacity: 0,
        y: 30,
        duration: 0.8,
      }, "-=0.5")
      .from(".hero-buttons", {
        opacity: 0,
        y: 25,
        duration: 0.7,
      }, "-=0.4")
      .from(".hero-rating", {
        opacity: 0,
        y: 20,
        duration: 0.6,
      }, "-=0.3")
      .from(".hero-visual", {
        opacity: 0,
        scale: 0.75,
        duration: 1.3,
        ease: "power3.out",
      }, "-=1.2")
      .from(".hero-bottom-text, .hero-side-text", {
        opacity: 0,
        duration: 0.8,
      }, "-=0.5");

    }, heroRef);

    return () => ctx.revert();
  }, []);

  return (
   <section className="hero" id="home" ref={heroRef}>

      <div className="hero-content">
        <p className="hero-tag">
          CRAFTED FOR THE CONNOISSEUR
        </p>

        <h1>
          Taste the
          <br />
          <span>Dark Luxury.</span>
        </h1>

        <p className="hero-description">
          Discover the art of fine chocolate.
          Rich flavours, carefully crafted for
          moments worth remembering.
        </p>

        <div className="hero-buttons">
         <a href="#collection" className="primary-btn">
          Explore Collection <span>↗</span>
          </a>

           <a href="#story" className="secondary-btn">
              Our Story <span>↗</span>
               </a>
              </div>

        <div className="hero-rating">
          <span>✦ ✦ ✦ ✦ ✦</span>
          <p>AN EXPERIENCE BEYOND TASTE</p>
        </div>
      </div>

      <div className="hero-visual">
        <div className="hero-glow"></div>

       <div className="hero-visual">
  <div className="hero-glow"></div>

  {show3D && (
    <Suspense fallback={null}>
      <Hero3D />
    </Suspense>
  )}
</div>
      </div>

      <div className="hero-bottom-text">
        THE ART OF PURE CHOCOLATE — CACAO NOIR
      </div>

      <div className="hero-side-text">
        EST. 2026
      </div>

    </section>
  );
}

export default Hero;
