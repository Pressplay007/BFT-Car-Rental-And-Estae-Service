import { PageHero } from "../../../../components/page-hero";
import image from "../../../../assets/images/avi-werde-hHz4yrvxwlA-unsplash.jpg";

export function Hero({ title = "About BFT" }) {
  return <PageHero title={title} image={image} />;
}
