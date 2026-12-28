
import "./Footer.css";

function Footer() {
  return (
    <footer className="footer" id="footer">

      <div className="footer-main">
        <div className="footer-brand">
          <a href="#home" className="footer-logo">
            CACAO <span>NOIR.</span>
          </a>

          <p>
            The art of pure chocolate.
            Crafted for moments worth remembering.
          </p>

          <span className="footer-est">EST. 2026</span>
        </div>

        <div className="footer-column">
          <h3>EXPLORE</h3>
          <a href="#home">Home</a>
          <a href="#story">Our Story</a>
          <a href="#ingredients">Our Craft</a>
          <a href="#collection">Collection</a>
        </div>

        <div className="footer-column">
          <h3>EXPERIENCE</h3>
          <a href="#reviews">Testimonials</a>
          <a href="#contact">Contact Us</a>
          <a href="#contact">Enquiries</a>
        </div>

        <div className="footer-column">
          <h3>CONNECT</h3>
          <a href="#contact">Get in Touch ↗</a>
          <p>For collaborations and enquiries.</p>
        </div>
      </div>

      <div className="footer-bottom">
        <p>© 2026 CACAO NOIR. ALL RIGHTS RESERVED.</p>

        <p>MADE WITH PASSION & CACAO.</p>

        <a href="#home" className="back-to-top">
          BACK TO TOP ↑
        </a>
      </div>
    </footer>
  );
}

export default Footer;
