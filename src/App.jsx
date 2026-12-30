import { useState } from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Story from "./components/Story";
import Ingredients from "./components/Ingredients";
import ProductSection from "./components/ProductSection";
import Testimonials from "./components/Testimonials";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

function App() {
  const [enquiry, setEnquiry] = useState(null);

  return (
    <>
      <Navbar />
      <Hero />
      <Story />
      <Ingredients />

      <ProductSection onEnquire={setEnquiry} />

      <Testimonials />

      <Contact enquiry={enquiry} />

      <Footer />
    </>
  );
}

export default App;