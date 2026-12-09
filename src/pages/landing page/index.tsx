import { ArrowRight, ArrowUpRight, Building2, CarFront, MapPin, Star, Truck } from "lucide-react";
import { Link } from "react-router-dom";
import vehicleImage from "../../assets/images/2025-Toyota-Land-Cruiser-250-004-1440w.jpg";
import homeImage from "../../assets/images/avi-werde-hHz4yrvxwlA-unsplash.jpg";
import logisticsImage from "../../assets/images/Logistics Transport Freight Shipping Cargo Import Export Customs_.jpeg";
import reviewerImage from "../../assets/images/testimonia1.jpg";

const services = [
  {
    title: "Car rental",
    description: "Vehicles and professional drivers for business, events and travel.",
    image: vehicleImage,
    icon: CarFront,
  },
  {
    title: "Fleet & logistics",
    description: "Transport and fleet support for goods and day-to-day operations.",
    image: logisticsImage,
    icon: Truck,
  },
  {
    title: "Estate services",
    description: "Property management, sales and support for owners and tenants.",
    image: homeImage,
    icon: Building2,
  },
];

export default function LandingPage() {
  return (
    <main className="home-page">
      <section className="home-hero">
        <div className="site-container hero-grid">
          <div className="hero-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> BFT Car Rental &amp; Estate Services</p>
            <h1>Car rental, logistics &amp; property services <span>in Ghana.</span></h1>
            <p className="hero-description">
              Need a vehicle, transport support or help with a property? Our team in Accra can help you find the right service.
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="button-primary">Contact BFT <ArrowUpRight size={17} /></Link>
              <Link to="/services" className="button-text">View services <ArrowRight size={16} /></Link>
            </div>
          </div>
          <figure className="hero-visual">
            <img className="hero-image" src={vehicleImage} alt="Toyota Land Cruiser on a wooded road" />
            <figcaption className="hero-photo-caption">Car rental · Accra, Ghana</figcaption>
          </figure>
        </div>
        <div className="site-container hero-service-rail">
          <span className="rail-intro">Our services</span>
          <Link to="/services"><CarFront size={18} /><span>Car rental</span><ArrowUpRight size={14} /></Link>
          <Link to="/services"><Truck size={18} /><span>Fleet &amp; logistics</span><ArrowUpRight size={14} /></Link>
          <Link to="/services"><Building2 size={18} /><span>Estate services</span><ArrowUpRight size={14} /></Link>
        </div>
      </section>

      <section className="home-services section-space">
        <div className="site-container">
          <div className="section-heading services-heading">
            <div>
              <p className="eyebrow"><span className="eyebrow-line" /> What we do</p>
              <h2>Services for travel, transport and property.</h2>
            </div>
            <p className="section-intro">BFT works with individuals, families and businesses across Accra and Ghana.</p>
          </div>
          <div className="service-grid">
            {services.map(({ title, description, image, icon: Icon }) => (
              <Link to="/services" className="service-card" key={title}>
                <div className="service-card-image-wrap"><img src={image} alt="" className="service-card-image" /></div>
                <div className="service-card-copy">
                  <div className="service-card-heading"><Icon size={18} /><h3>{title}</h3><ArrowUpRight size={15} /></div>
                  <p>{description}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="services-more"><Link to="/services">All services <ArrowRight size={16} /></Link></div>
        </div>
      </section>

      <section className="home-about section-space">
        <div className="site-container about-grid">
          <div className="about-visual">
            <img src={homeImage} alt="Modern property with a pool" />
            <div className="about-image-label"><MapPin size={15} /><span>Madina, Accra</span></div>
          </div>
          <div className="about-copy">
            <p className="eyebrow"><span className="eyebrow-line" /> About BFT</p>
            <h2>One local team for your transport and property needs.</h2>
            <p className="about-lead">BFT Car Rental &amp; Estate Services provides car hire, fleet and transport logistics, and estate services across Accra and Ghana.</p>
            <p className="about-detail">Whether you’re planning a trip, moving goods or need help managing a property, our team can guide you to the right service.</p>
            <Link to="/about" className="button-outline">More about BFT <ArrowUpRight size={16} /></Link>
          </div>
        </div>
      </section>

      <section className="home-review section-space">
        <div className="site-container review-layout">
          <div className="review-side-note"><span>Customer review</span></div>
          <div className="review-content">
            <div className="review-stars" aria-label="5 out of 5 stars">{Array.from({ length: 5 }, (_, i) => <Star key={i} size={15} fill="currentColor" />)}</div>
            <blockquote>“Amazing! You guys are doing very well. Keep up the good work. Will definitely recommend BFT...”</blockquote>
            <div className="review-attribution">
              <img className="review-avatar-image" src={reviewerImage} alt="" />
              <span><strong>Nana Kofi</strong><small>Student, UG Legon</small></span>
            </div>
          </div>
          <div className="review-aside"><Link to="/contact">Contact BFT <ArrowRight size={15} /></Link></div>
        </div>
      </section>

      <section className="home-contact-band">
        <div className="site-container contact-band-inner">
          <div><p className="eyebrow eyebrow-light"><span className="eyebrow-line" /> Get in touch</p><h2>Need help with a booking<br />or property?</h2></div>
          <Link to="/contact" className="contact-band-button">Contact our team <ArrowUpRight size={18} /></Link>
        </div>
      </section>
    </main>
  );
}
