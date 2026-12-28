
import { useLayoutEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./ProductSection.css";

gsap.registerPlugin(ScrollTrigger);

const products = [
  {
    id: "01",
    name: "NOIR CLASSIC",
    category: "SIGNATURE DARK CHOCOLATE",
    price: "₹499",
    image:
          "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=900",
  },
  {
    id: "02",
    name: "GOLDEN TRUFFLE",
    category: "ARTISAN CHOCOLATE TRUFFLES",
    price: "₹699",
    image:
      "https://images.unsplash.com/photo-1549007994-cb92caebd54b?w=900",
  },
  {
    id: "03",
    name: "SIGNATURE BOX",
    category: "LUXURY CHOCOLATE COLLECTION",
    price: "₹999",
    image:
      "https://images.unsplash.com/photo-1511381939415-e44015466834?w=900",
  },
];

function ProductSection() {
  const sectionRef = useRef(null);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 60,
        duration: 1,
        stagger: 0.2,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      className="products-section"
      id="collection"
      ref={sectionRef}
    >
      <div className="products-heading">
        <p>CURATED INDULGENCE</p>

        <h2>
          The Signature
          <br />
          <span>Collection.</span>
        </h2>

        <p className="products-subtitle">
          Discover creations made for extraordinary moments.
        </p>
      </div>

      <div className="products-grid">
        {products.map((product) => (
          <article className="product-card" key={product.id}>
            <div className="product-image">
              <img src={product.image} alt={product.name} />

              <span className="product-number">
                {product.id}
              </span>

              <a
                href="#contact"
                className="product-overlay"
              >
                ENQUIRE NOW ↗
              </a>
            </div>

            <div className="product-details">
              <div>
                <p>{product.category}</p>
                <h3>{product.name}</h3>
              </div>

              <span className="product-price">
                {product.price}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="products-footer">
        <span>CRAFTED WITH PASSION</span>
        <span>DISCOVER THE ART OF CHOCOLATE</span>
      </div>
    </section>
  );
}

export default ProductSection;
