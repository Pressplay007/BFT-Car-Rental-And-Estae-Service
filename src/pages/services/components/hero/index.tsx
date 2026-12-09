import { PageHero } from "../../../../components/page-hero";
import image from "../../../../assets/images/2025-Toyota-Land-Cruiser-250-004-1440w.jpg";

export function Hero({ title = "Our services" }) {
  return <PageHero title={title} image={image} />;
}
