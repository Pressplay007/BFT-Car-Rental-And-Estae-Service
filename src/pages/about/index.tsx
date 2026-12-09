import { ArrowRight, Building2, CarFront, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "./components/hero";
import aboutImage from "../../assets/images/pexels-expect-best-79873-323780.jpg";

const areas = [
  { icon: CarFront, name: "Car rental", detail: "Cars for business, events and travel." },
  { icon: Truck, name: "Transport & logistics", detail: "Fleet and goods transport support." },
  { icon: Building2, name: "Estate services", detail: "Property management and sales." },
];

export default function AboutPage() {
  return (
    <main className="inner-page about-page">
      <Hero />
      <section className="about-intro-section">
        <div className="site-container about-intro-grid">
          <div className="about-intro-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> About the company</p>
            <h2>Car rental and estate services from an Accra team.</h2>
            <p>BFT Car Rental &amp; Estate Services provides car rentals, transport logistics, property management and real estate support for individuals and businesses.</p>
            <p>We’re based in Madina and serve customers in Accra and across Ghana. Get in touch and tell us what you need; our team will point you to the right service.</p>
            <Link to="/contact" className="button-primary">Contact BFT <ArrowRight size={16} /></Link>
          </div>
          <figure className="about-intro-photo">
            <img src={aboutImage} alt="A residential property" />
          </figure>
        </div>
      </section>

      <section className="about-areas-section">
        <div className="site-container">
          <div className="about-areas-heading">
            <div><p className="eyebrow"><span className="eyebrow-line" /> What we handle</p><h2>Our main service areas</h2></div>
            <Link to="/services">See all services <ArrowRight size={16} /></Link>
          </div>
          <div className="about-area-list">
            {areas.map(({ icon: Icon, name, detail }) => (
              <Link to="/services" className="about-area-item" key={name}>
                <Icon size={21} />
                <span><strong>{name}</strong><small>{detail}</small></span>
                <ArrowRight size={17} />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
