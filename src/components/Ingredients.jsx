
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Ingredients.css";

gsap.registerPlugin(ScrollTrigger);

const ingredients = [
  {
    number: "01",
    title: "Fine Cacao",
    description:
      "Carefully selected cacao beans bring depth, character and richness to every creation.",
    image:
      "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
  },
  {
    number: "02",
    title: "Pure Cocoa",
    description:
      "A deep, intense chocolate experience crafted for those who appreciate the finer things.",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900",
  },
  {
    number: "03",
    title: "Artisan Craft",
    description:
      "Every detail reflects patience, precision and a passion for exceptional chocolate.",
    image:
      "https://images.unsplash.com/photo-1481391319762-47dff72954d9?w=900",
  },
];

function Ingredients() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".ingredient-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 65,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="ingredients-section"
      id="ingredients"
      ref={sectionRef}
    >
      <div className="ingredients-heading">
        <p>THE ART OF PERFECTION</p>
        <h2>
          The Essence of
          <br />
          <span>Every Creation.</span>
        </h2>
        <div className="ingredients-divider"></div>
        <p className="ingredients-subtitle">
          Exceptional chocolate begins with exceptional ingredients.
        </p>
      </div>

      <div className="ingredients-grid">
        {ingredients.map((item) => (
          <article className="ingredient-card" key={item.number}>
            <div className="ingredient-image">
              <img src={item.image} alt={item.title} />
              <span>{item.number}</span>
            </div>

            <div className="ingredient-info">
              <h3>{item.title}</h3>
              <p>{item.description}</p>
              <div className="ingredient-line"></div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}

export default Ingredients;
