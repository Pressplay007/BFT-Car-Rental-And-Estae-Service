import { PageHero } from "../../../../components/page-hero";
import image from "../../../../assets/images/stephan-bechert-yFV39g6AZ5o-unsplash.jpg";

export function Hero({ title = "Contact BFT" }) {
  return <PageHero title={title} image={image} />;
}
