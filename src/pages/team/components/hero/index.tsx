import { PageHero } from "../../../../components/page-hero";
import image from "../../../../assets/images/WhatsApp-Image-2024-10-09-at-7.10.33-PM-e1728559972952.jpeg";

export function Hero({ title = "Meet the team" }) {
  return <PageHero title={title} image={image} />;
}
