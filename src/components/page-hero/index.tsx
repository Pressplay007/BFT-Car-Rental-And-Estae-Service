import { ChevronRight } from "lucide-react";
import { Link } from "react-router-dom";

interface PageHeroProps {
  title: string;
  image: string;
}

export function PageHero({ title, image }: PageHeroProps) {
  return (
    <section className="page-hero">
      <div className="site-container page-hero-layout">
        <div className="page-hero-copy">
          <h1>{title}</h1>
          <nav className="page-breadcrumb" aria-label="Breadcrumb">
            <Link to="/">Home</Link><ChevronRight size={14} /><span aria-current="page">{title}</span>
          </nav>
        </div>
        <img className="page-hero-image" src={image} alt="" />
      </div>
    </section>
  );
}
