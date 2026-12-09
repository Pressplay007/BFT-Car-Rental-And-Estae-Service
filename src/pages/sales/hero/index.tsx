import { PageHero } from "../../../components/page-hero";
import image from "../../../assets/images/frames-for-your-heart-mR1CIDduGLc-unsplash.jpg";

export function Hero({ title = "Property sales" }) {
  return <PageHero title={title} image={image} />;
}
