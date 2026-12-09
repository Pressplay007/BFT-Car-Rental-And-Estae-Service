import { PageHero } from "../../../components/page-hero";
import image from "../../../assets/images/Sunrise @ Kakum National Park GH (1).jpeg";

export function Hero({ title = "Diaspora in Ghana" }) {
  return <PageHero title={title} image={image} />;
}
