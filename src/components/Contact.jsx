
import { useLayoutEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import "./Contact.css";

gsap.registerPlugin(ScrollTrigger);

function Contact() {
  const sectionRef = useRef(null);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    message: "",
  });

  const [status, setStatus] = useState("");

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

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    setStatus(
      "Your enquiry form is ready! Connect an email service to receive submissions."
    );

    setFormData({
      name: "",
      email: "",
      message: "",
    });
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

          <button type="submit" className="contact-submit">
            SEND YOUR ENQUIRY <span>↗</span>
          </button>

          {status && (
            <p className="contact-status">{status}</p>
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
