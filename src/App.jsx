import Navbar from "./components/Navbar";
import Hero from "./sections/Hero";
import Stats from "./sections/Stats";
import About from "./sections/About";
import NewInStore from "./sections/NewInStore";
import AllProduct from "./sections/AllProduct";
import Testimonial from "./sections/Testimonial";
import CTA from "./sections/CTA";
import Footer from "./sections/Footer";
import BestManufacturer from "./sections/BestManufacturer";


function App() {
return (
<>
<Navbar />
  <Hero />
<Stats />
<About />
<NewInStore />
<BestManufacturer />
<AllProduct />
<Testimonial />
<CTA />
<Footer />
  </>
);
}


export default App;