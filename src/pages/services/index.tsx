import { ArrowUpRight } from "lucide-react";
import { Link } from "react-router-dom";
import { Hero } from "./components/hero";
import rentalImage from "../../assets/images/pexels-ivan-s-8962228.jpg";
import salesImage from "../../assets/images/pexels-pavel-danilyuk-7937753.jpg";
import carImage from "../../assets/images/pexels-pixabay-164634.jpg";
import fleetImage from "../../assets/images/pexels-sadi-hockmuller-2055469670-29205860.jpg";
import constructionImage from "../../assets/images/pexels-quang-nguyen-vinh-222549-2138126.jpg";
import logisticsImage from "../../assets/images/Logistics Transport Freight Shipping Cargo Import Export Customs_.jpeg";
import propertyImage from "../../assets/images/pexels-kindelmedia-7578977.jpg";
import landscapingImage from "../../assets/images/pexels-pixabay-158028.jpg";

const services = [
  {
    title: "Rental agency",
    description: "We help property owners and tenants find suitable rental homes in the right location.",
    image: rentalImage,
  },
  {
    title: "Property sales",
    description: "Support for owners looking to sell land or property in Ghana.",
    image: salesImage,
  },
  {
    title: "Car rental",
    description: "Car hire for weddings, business, airport pickup and private travel, with driver options.",
    image: carImage,
  },
  {
    title: "Fleet management",
    description: "Day-to-day supervision and operations support for transport vehicle owners.",
    image: fleetImage,
  },
  {
    title: "Construction",
    description: "Renovation and building project support through skilled contractors and artisans.",
    image: constructionImage,
  },
  {
    title: "Logistics services",
    description: "Goods transport from ports, warehouses and factories to destinations across Ghana.",
    image: logisticsImage,
  },
  {
    title: "Property management",
    description: "Routine property maintenance, including electrical, plumbing and gardening work.",
    image: propertyImage,
  },
  {
    title: "Landscaping",
    description: "Landscape design and maintenance for homes, hotels, churches and businesses.",
    image: landscapingImage,
  },
];

export default function AllServices() {
  return (
    <main className="inner-page services-page">
      <Hero />
      <section className="services-page-section">
        <div className="site-container">
          <div className="services-page-intro">
            <h2>What can we help with?</h2>
            <p>Choose a service below or contact our team if you’re not sure where to start.</p>
          </div>
          <div className="services-page-grid">
            {services.map((service) => (
              <article className="services-page-card" key={service.title}>
                <img src={service.image} alt="" />
                <div className="services-page-card-copy">
                  <h3>{service.title}</h3>
                  <p>{service.description}</p>
                  <Link to="/contact">Ask about this service <ArrowUpRight size={15} /></Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
