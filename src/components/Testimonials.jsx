
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Testimonials.css";

gsap.registerPlugin(ScrollTrigger);

const reviews = [
  {
    name: "Aarav Mehta",
    location: "Mumbai, India",
    quote:
      "An extraordinary chocolate experience. The richness and attention to detail make every bite feel special.",
    number: "01",
  },
  {
    name: "Isha Kapoor",
    location: "New Delhi, India",
    quote:
      "Beautiful presentation, incredible flavour and a truly premium experience. Perfect for gifting.",
    number: "02",
  },
  {
    name: "Rohan Malhotra",
    location: "Bengaluru, India",
    quote:
      "The perfect balance of elegance and indulgence. Definitely a memorable chocolate experience.",
    number: "03",
  },
];

function Testimonials() {
  const sectionRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const activeReview = reviews[activeIndex];

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".testimonials-content", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 45,
        duration: 1,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  const changeReview = (direction) => {
    setActiveIndex((current) => {
      return (
        (current + direction + reviews.length) %
        reviews.length
      );
    });
  };

  return (
    <section
      className="testimonials-section"
      id="reviews"
      ref={sectionRef}
    >
      <div className="testimonials-heading">
        <p>WORDS OF APPRECIATION</p>
        <h2>
          Moments Worth
          <br />
          <span>Remembering.</span>
        </h2>
      </div>

      <div className="testimonials-content">
        <div className="review-stars">★★★★★</div>

        <span className="review-quote-mark">“</span>

        <p className="review-quote" key={activeReview.number}>
          {activeReview.quote}
        </p>

        <div className="review-author">
          <h3>{activeReview.name}</h3>
          <p>{activeReview.location}</p>
        </div>

        <div className="review-controls">
          <button
            onClick={() => changeReview(-1)}
            aria-label="Previous review"
          >
            ←
          </button>

          <span>
            {activeReview.number} / 03
          </span>

          <button
            onClick={() => changeReview(1)}
            aria-label="Next review"
          >
            →
          </button>
        </div>
      </div>

      <p className="testimonials-footer">
        THE CACAO NOIR EXPERIENCE
      </p>
    </section>
  );
}

export default Testimonials;
