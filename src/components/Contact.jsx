
import { useLayoutEffect, useEffect, useRef, useState } from "react";
import emailjs from "@emailjs/browser";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

const SERVICE_ID = "service_cuqbuvh";
const TEMPLATE_ID = "template_x1kgnku";
const PUBLIC_KEY = "MSENY1UY5OpqEqa_A";

function Contact({ enquiry }) {
  const sectionRef = useRef(null);

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");
  const [sending, setSending] = useState(false);

  useLayoutEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from(".contact-content > *", {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 75%",
        },
        opacity: 0,
        y: 35,
        duration: 0.9,
        stagger: 0.15,
        ease: "power3.out",
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  useEffect(() => {
    if (enquiry) {
      setFormData((prev) => ({
        ...prev,
        message: `Product: ${enquiry.product}
Quantity: ${enquiry.quantity}
Unit Price: ₹${enquiry.price}
Total Price: ₹${enquiry.total}

I would like to enquire about this product.`,
      }));

      setStatus("");
    }
  }, [enquiry]);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSending(true);
    setStatus("");

    const templateParams = {
      customer_name: formData.name,
      customer_email: formData.email,

      product_name: enquiry?.product || "General Enquiry",
      quantity: enquiry?.quantity || "N/A",
      unit_price: enquiry?.price || "N/A",
      total_price: enquiry?.total || "N/A",

      message: formData.message,
    };

    try {
      await emailjs.send(
        SERVICE_ID,
        TEMPLATE_ID,
        templateParams,
        PUBLIC_KEY
      );

      setStatus("Thank you! Your enquiry has been sent successfully.");

      setFormData({
        name: "",
        email: "",
        message: "",
      });
    } catch (error) {
      console.error("EmailJS Error:", error);

      setStatus(
        "Unable to send your enquiry. Please try again."
      );
    } finally {
      setSending(false);
    }
  };

  return (
    <section
      className="contact-section"
      id="contact"
      ref={sectionRef}
    >
      <div className="contact-content">
        <div className="contact-heading">
          <p className="contact-tag">LET'S CONNECT</p>

          <h2>
            A Taste of
            <br />
            <span>Something Extraordinary.</span>
          </h2>

          <p className="contact-description">
            Have a question, a gifting idea or simply want
            to experience the art of fine chocolate?
            We'd love to hear from you.
          </p>
        </div>

        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="form-group">
            <label htmlFor="name">YOUR NAME</label>

            <input
              id="name"
              name="name"
              type="text"
              placeholder="Enter your name"
              value={formData.name}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">EMAIL ADDRESS</label>

            <input
              id="email"
              name="email"
              type="email"
              placeholder="Enter your email"
              value={formData.email}
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="message">YOUR MESSAGE</label>

            <textarea
              id="message"
              name="message"
              placeholder="Tell us what you have in mind..."
              rows="4"
              value={formData.message}
              onChange={handleChange}
              required
            />
          </div>

          <button
            type="submit"
            className="contact-submit"
            disabled={sending}
          >
            {sending ? "SENDING..." : "SEND YOUR ENQUIRY"}
            {!sending && <span> →</span>}
          </button>

          {status && (
            <p className="contact-status" role="status">
              {status}
            </p>
          )}
        </form>
      </div>

      <div className="contact-bottom">
        <span>CACAO NOIR — THE ART OF PURE CHOCOLATE</span>
        <span>CRAFTED FOR THE CONNOISSEUR</span>
      </div>
    </section>
  );
}

export default Contact;
