
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Story.css";

gsap.registerPlugin(ScrollTrigger);

function Story() {
  const storyRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".story-image", {
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 75%",
        },
        opacity: 0,
        x: -80,
        duration: 1.2,
        ease: "power3.out",
      });

      gsap.from(".story-content > *", {
        scrollTrigger: {
          trigger: storyRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, storyRef);

    return () => ctx.revert();
  }, []);

  return (
    <section className="story-section" id="story" ref={storyRef}>
      <div className="story-image">
        <img
          src="https://images.unsplash.com/photo-1511381939415-e44015466834?w=1000"
          alt="Premium artisan dark chocolate"
        />

        <div className="story-image-label">
          <span>01 / 03</span>
          <p>THE ART OF CHOCOLATE</p>
        </div>
      </div>

      <div className="story-content">
        <p className="story-tag">OUR PHILOSOPHY</p>

        <h2>
          Not Just Chocolate.
          <br />
          <span>An Art Form.</span>
        </h2>

        <div className="story-line"></div>

        <p className="story-description">
          At CACAO NOIR, we believe that chocolate is more
          than a flavour. It is an experience, an emotion,
          and a moment of pure indulgence.
        </p>

        <p className="story-description secondary">
          Every creation celebrates the richness of cacao,
          the beauty of craftsmanship, and the pursuit of
          extraordinary taste.
        </p>

        <a href="#collection" className="story-link">
          DISCOVER OUR CRAFT <span>↗</span>
        </a>

        <div className="story-number">01</div>
      </div>
    </section>
  );
}

export default Story;
