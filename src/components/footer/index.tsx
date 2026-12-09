import { ArrowUpRight, Facebook, Instagram, Mail, MapPin, Phone } from "lucide-react";
import { Link } from "react-router-dom";
import Logo from "../../assets/images/cropped-cropped-logo_1.png";

const footerLinks = [
  { label: "About BFT", to: "/about" },
  { label: "Our services", to: "/services" },
  { label: "Meet the team", to: "/team" },
  { label: "For the diaspora", to: "/diaspora" },
  { label: "Property sales", to: "/sales" },
];

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="site-container footer-main">
        <div className="footer-brand-column">
          <Link to="/" className="footer-logo" aria-label="BFT home">
            <img src={Logo} alt="BFT Car Rental & Estate Services" />
          </Link>
          <p>Car rental, transport and estate services from our team in Madina, Accra.</p>
          <div className="footer-socials" aria-label="Social links">
            <a href="https://web.facebook.com/BFTcarRentalAndEstateServices/" target="_blank" rel="noreferrer" aria-label="BFT on Facebook"><Facebook size={17} /></a>
            <a href="https://www.instagram.com/mybftservices/" target="_blank" rel="noreferrer" aria-label="BFT on Instagram"><Instagram size={17} /></a>
          </div>
        </div>

        <div className="footer-column">
          <h2>Explore</h2>
          {footerLinks.map((link) => <Link key={link.to} to={link.to}>{link.label}</Link>)}
        </div>

        <div className="footer-column footer-contact-column">
          <h2>Get in touch</h2>
          <a href="tel:+233302524020"><Phone size={17} /> <span>+233 302 524 020</span></a>
          <a href="mailto:info.mybftservices@gmail.com"><Mail size={17} /> <span>info.mybftservices@gmail.com</span></a>
          <span><MapPin size={17} /> <span>17 Ataa Avenue, Madina<br />Accra, Ghana</span></span>
          <Link className="footer-contact-link" to="/contact">Send us an enquiry <ArrowUpRight size={16} /></Link>
        </div>

      </div>

      <div className="site-container footer-bottom">
        <span>© {new Date().getFullYear()} BFT Car Rental &amp; Estate Services</span>
        <span>17 Ataa Avenue, Madina, Accra</span>
      </div>
    </footer>
  );
}
