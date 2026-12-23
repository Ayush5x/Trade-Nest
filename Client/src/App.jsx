import MarketTicker from "./component/MarketTicker";
import Navbar from "./component/NavBar";
import Hero from "./component/Hero";

function App() {
  return (
    <>
      {/* Market Ticker */}
      <MarketTicker/>

      {/* Navigation Bar */}
      <Navbar />

      {/* Website Content */}
      <main id="home" className="min-h-screen bg-white">
        <Hero />

        {/* Next sections will be added here */}
        <section id="listings">
          {/* Courses */}
        </section>

        <section id="research">
          {/* Research */}
        </section>

        <section id="about">
          {/* About */}
        </section>

        <section id="testimonials">
          {/* Testimonials */}
        </section>

        <section id="contact">
          {/* Contact */}
        </section>
      </main>
    </>
  );
}

export default App;
