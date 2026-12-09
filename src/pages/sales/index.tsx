import { ArrowRight, Building2, KeyRound, MapPin } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "./hero";

export default function SalesSection() {
  return (
    <main className="inner-page property-sales-page">
      <Hero />
      <section className="property-sales-section">
        <div className="site-container">
          <div className="property-sales-intro">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> Property sales</p>
              <h2>Buying or selling property in Ghana?</h2>
            </div>
            <p>Talk with our team about the property you want to sell or the kind of place you’re looking for. We’ll confirm the current options and explain the next steps.</p>
          </div>

          <div className="property-sales-options">
            <article><Building2 size={22} /><h3>For property owners</h3><p>Tell us about your land or property and how you’d like to proceed.</p></article>
            <article><KeyRound size={22} /><h3>For buyers</h3><p>Share your location and property requirements with our team.</p></article>
            <article><MapPin size={22} /><h3>Across Ghana</h3><p>We’re based in Madina, Accra and can discuss enquiries from other regions.</p></article>
          </div>

          <div className="property-sales-contact">
            <div><span>To check availability or discuss a property</span><strong>Contact BFT directly.</strong></div>
            <Link to="/contact">Make an enquiry <ArrowRight size={16} /></Link>
          </div>
        </div>
      </section>
    </main>
  );
}
