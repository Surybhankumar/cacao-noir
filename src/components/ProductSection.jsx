
import { useLayoutEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Search, SlidersHorizontal, X } from "lucide-react";
import "./ProductSection.css";

gsap.registerPlugin(ScrollTrigger);


const products = [
  {
  id: "01",
  name: "NOIR CLASSIC",
  category: "DARK CHOCOLATE",
  price: 499,
  image: "/images/products/noir-classic.png",

  description:
    "A rich dark chocolate creation with deep cocoa notes and a smooth finish.",

  ingredients:
    "Cocoa mass, cocoa butter, sugar, vanilla.",

  flavour:
    "Bold cocoa with subtle roasted notes.",
},
 {
  id: "02",
  name: "GOLDEN TRUFFLE",
  category: "TRUFFLES",
  price: 699,
  image: "/images/products/golden-truffle.png",
  description:
    "Silky chocolate truffles with a luxurious melt-in-the-mouth centre.",
  ingredients:
    "Cocoa, cream, cocoa butter, sugar, vanilla.",
  flavour:
    "Smooth chocolate with delicate creamy notes.",
},
 {
  id: "03",
  name: "SIGNATURE BOX",
  category: "GIFT COLLECTION",
  price: 999,
  image: "/images/products/signature-box.png",
  description:
    "An elegant assortment of handcrafted chocolates, beautifully presented for memorable celebrations.",
  ingredients:
    "Cocoa mass, cocoa butter, milk solids, sugar, hazelnuts, almonds, vanilla.",
  flavour:
    "A delightful mix of rich cocoa, roasted nuts and creamy sweetness.",
},
  {
  id: "04",
  name: "MIDNIGHT HAZELNUT",
  category: "DARK CHOCOLATE",
  price: 599,
  image: "/images/products/midnight-hazelnut.png",
  description:
    "A luxurious dark chocolate creation blended with roasted hazelnuts for a rich and satisfying experience.",
  ingredients:
    "Dark chocolate, cocoa mass, cocoa butter, sugar, roasted hazelnuts, vanilla.",
  flavour:
    "Intense cocoa balanced with crunchy roasted hazelnut notes.",
},
  {
  id: "05",
  name: "BELGIAN MILK DELIGHT",
  category: "MILK CHOCOLATE",
  price: 449,
  image: "/images/products/belgian-milk.png",
  description:
    "A creamy milk chocolate creation inspired by Belgian chocolate craftsmanship, delivering a smooth and indulgent taste.",
  ingredients:
    "Milk solids, cocoa mass, cocoa butter, sugar, vanilla.",
  flavour:
    "Creamy milk chocolate with delicate cocoa sweetness.",
},
  {
  id: "06",
  name: "VELVET CARAMEL",
  category: "TRUFFLES",
  price: 799,
  image: "/images/products/velvet-caramel.png",
  description:
    "Delicate chocolate truffles filled with smooth caramel, crafted for a rich and luxurious indulgence.",
  ingredients:
    "Cocoa, cocoa butter, cream, sugar, caramel, vanilla.",
  flavour:
    "Silky chocolate with buttery caramel sweetness.",
},
 {
  id: "07",
  name: "COCOA ALMOND CRUNCH",
  category: "DARK CHOCOLATE",
  price: 549,
  image: "/images/products/cocoa-almond.png",
  description:
    "A bold dark chocolate bar enriched with crunchy roasted almonds for the perfect balance of texture and taste.",
  ingredients:
    "Dark chocolate, cocoa mass, cocoa butter, sugar, roasted almonds, vanilla.",
  flavour:
    "Deep cocoa richness with nutty roasted almond crunch.",
},
  {
  id: "08",
  name: "ROYAL GIFT HAMPER",
  category: "GIFT COLLECTION",
  price: 1499,
  image: "/images/products/royal-hamper.png",
  description:
    "A premium chocolate gift hamper featuring an elegant selection of signature treats, perfect for special occasions.",
  ingredients:
    "Assorted chocolates, cocoa mass, cocoa butter, milk solids, sugar, nuts, vanilla.",
  flavour:
    "A curated mix of creamy, nutty and rich chocolate flavours.",
},
  {
  id: "09",
  name: "DARK INTENSE 85%",
  category: "DARK CHOCOLATE",
  price: 899,
  image: "/images/products/dark-intense.png",
  description:
    "An intense dark chocolate experience crafted for true cocoa lovers, featuring a bold 85% cocoa profile.",
  ingredients:
    "Cocoa mass, cocoa butter, sugar, vanilla.",
  flavour:
    "Strong bitter cocoa notes with a deep, elegant finish.",
},
];


const categories = [
  "ALL",
  "DARK CHOCOLATE",
  "MILK CHOCOLATE",
  "TRUFFLES",
  "GIFT COLLECTION",
];

function ProductSection({ onEnquire }) {
  const sectionRef = useRef(null);

  const [search, setSearch] = useState("");
  const [activeCategory, setActiveCategory] = useState("ALL");
  const [sortOrder, setSortOrder] = useState("featured");
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [quantity, setQuantity] = useState(1);

  const filteredProducts = useMemo(() => {
    let result = products.filter((product) => {
      const matchesSearch =
        product.name.toLowerCase().includes(search.toLowerCase()) ||
        product.category.toLowerCase().includes(search.toLowerCase());

      const matchesCategory =
        activeCategory === "ALL" ||
        product.category === activeCategory;

      return matchesSearch && matchesCategory;
    });

    if (sortOrder === "low-high") {
      result.sort((a, b) => a.price - b.price);
    }

    if (sortOrder === "high-low") {
      result.sort((a, b) => b.price - a.price);
    }

    return result;
  }, [search, activeCategory, sortOrder]);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".product-card", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 40,
        duration: 0.8,
        stagger: 0.15,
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

      <div className="product-toolbar">
        <div className="product-search">
          <Search size={18} />

          <input
            type="text"
            placeholder="Search chocolates..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          {search && (
            <button
              type="button"
              onClick={() => setSearch("")}
              aria-label="Clear search"
            >
              <X size={16} />
            </button>
          )}
        </div>

        <div className="product-sort">
          <SlidersHorizontal size={17} />

          <select
            value={sortOrder}
            onChange={(e) => setSortOrder(e.target.value)}
            aria-label="Sort products"
          >
            <option value="featured">Featured</option>
            <option value="low-high">Price: Low to High</option>
            <option value="high-low">Price: High to Low</option>
          </select>
        </div>
      </div>

      <div className="product-filters">
        {categories.map((category) => (
          <button
            key={category}
            type="button"
            className={
              activeCategory === category ? "active" : ""
            }
            onClick={() => setActiveCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="product-results">
        <span>OUR COLLECTION</span>
        <span>{filteredProducts.length} PRODUCTS</span>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <article className="product-card" key={product.id}>
              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="product-number">
                  {product.id}
                </span>

                <button
  type="button"
  className="product-overlay"
  onClick={() => {
  setSelectedProduct(product);
  setQuantity(1);
}}
>
  VIEW DETAILS →
</button>
              </div>

              <div className="product-details">
                <div>
                  <p>{product.category}</p>
                  <h3>{product.name}</h3>
                </div>

                <span className="product-price">
                  ₹{product.price}
                </span>
              </div>
            </article>
          ))
        ) : (
          <div className="no-products">
            <h3>No chocolates found.</h3>
            <p>Try another search or category.</p>

            <button
              type="button"
              onClick={() => {
                setSearch("");
                setActiveCategory("ALL");
                setSortOrder("featured");
              }}
            >
              CLEAR FILTERS
            </button>
          </div>
        )}
      </div>
      {selectedProduct && (
  <div
    className="product-modal"
    onClick={() => setSelectedProduct(null)}
  >
    <div
      className="product-modal-content"
      onClick={(e) => e.stopPropagation()}
    >
      <button
        className="modal-close"
        type="button"
        onClick={() => setSelectedProduct(null)}
        aria-label="Close product details"
      >
        <X size={22} />
      </button>

      <div className="modal-image">
        <img
          src={selectedProduct.image}
          alt={selectedProduct.name}
        />
      </div>

      <div className="modal-details">
        <p className="modal-category">
          {selectedProduct.category}
        </p>

        <h2>{selectedProduct.name}</h2>

       <p className="modal-description">
  {selectedProduct.description}
</p>

<div className="modal-info">
  <p>FLAVOUR PROFILE</p>
  <p>{selectedProduct.flavour}</p>

  <p>INGREDIENTS</p>
  <p>{selectedProduct.ingredients}</p>
</div>

        <div className="modal-price">
          ₹{selectedProduct.price}
        </div>
        <div className="quantity-selector">
  <span>QUANTITY</span>

  <div className="quantity-controls">
    <button
      type="button"
      onClick={() =>
        setQuantity((prev) => Math.max(1, prev - 1))
      }
    >
      −
    </button>

    <span>{quantity}</span>

    <button
      type="button"
      onClick={() =>
        setQuantity((prev) => Math.min(10, prev + 1))
      }
    >
      +
    </button>
  </div>
</div>

<div className="modal-total">
  TOTAL: ₹{selectedProduct.price * quantity}
</div>

       <a
  href="#contact"
  className="modal-enquire"
  onClick={() => {
    onEnquire({
      product: selectedProduct.name,
      quantity: quantity,
      price: selectedProduct.price,
      total: selectedProduct.price * quantity,
    });

    setSelectedProduct(null);
  }}
>
  ENQUIRE NOW →
</a>
      </div>
    </div>
  </div>
)}

      <div className="products-footer">
        <span>CRAFTED WITH PASSION</span>
        <span>DISCOVER THE ART OF CHOCOLATE</span>
      </div>
    </section>
  );
}

export default ProductSection;
