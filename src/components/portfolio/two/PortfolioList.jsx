import savoraimg from "../../../assets/images/brands/Thumbnails/Savora.png";
import Favora from "../../../assets/images/brands/Thumbnails/Favora.png";
import Brewnest from "../../../assets/images/brands/Thumbnails/Brewnest.png";
import PureLuxe from "../../../assets/images/brands/Thumbnails/PureLuxe.png";
import HavenCraft from "../../../assets/images/brands/Thumbnails/HavenCraft.png";
import HopsHighs from "../../../assets/images/brands/Thumbnails/HopsHighs.png";
import LunaThreads from "../../../assets/images/brands/Thumbnails/LunaThreads.png";
import PulseFit from "../../../assets/images/brands/Thumbnails/PulseFit.png";

import FadeInStagger from "../../animation/FadeInStagger";
import PortfolioCard from "./PortfolioCard";

const portfolioListData = [
  {
    id: crypto.randomUUID(),
    title: "Savora: Sip in Sophistication",
    description:
      "Exquisite beverages that blend elegance and exceptional taste for discerning palates.",
    img: savoraimg,
	tolink: "/portfolio/savora",
  },
  {
    id: crypto.randomUUID(),
    title: "Favora: Flavor that Refreshes",
    description:
      "Vibrant beverages crafted for flavor enthusiasts seeking delightful refreshment.",
    img: Favora,
	tolink: "/portfolio/favora",
  },
  {
    id: crypto.randomUUID(),
    title: "PureLuxe Skincare: Elegance Redefined",
    description:
      "Luxurious skincare focused on purity and natural beauty for discerning consumers.",
    img: PureLuxe,
	tolink: "/portfolio/pureluxe",
  },
  {
    id: crypto.randomUUID(),
    title: "BrewNest Café: Brewing Community",
    description:
      "Cozy coffee experiences that bring people together with warmth and quality brews.",
    img: Brewnest,
	tolink: "/portfolio/brewnest",
  },
  {
    id: crypto.randomUUID(),
    title: "Environmental Design",
    description:
      "Designing trade show booths, exhibition spaces, and immersive installations for events and conferences.",
    img: HavenCraft,
	tolink: "/portfolio/havencraft",
  },
  {
    id: crypto.randomUUID(),
    title: "HavenCraft: Comfort in Every Detail",
    description:
      "Handcrafted home decor that evokes warmth and personal touch, using sustainable materials.",
    img: HopsHighs,
	tolink: "/portfolio/hopshighs",
  },
  {
    id: crypto.randomUUID(),
    title: "LunaThreads: Fashion with a Bohemian Spirit",
    description:
      "Unique clothing pieces inspired by whimsy and creativity for the fashion-forward.",
    img: LunaThreads,
	tolink: "/portfolio/lunathreads",
  },
  {
    id: crypto.randomUUID(),
    title: "PulseFit Studio: Energize Your Workout",
    description:
      "Dynamic fitness space inspiring healthy lifestyles through innovative design.",
    img: PulseFit,
	tolink: "/portfolio/pulsefit",
  },
];
function PortfolioList() {
  return (
    <div className="section aximo-project-page aximo-section-padding5">
      <div className="container">
        <div className="row">
          {portfolioListData.map((portfolio, index) => (
            <FadeInStagger
              className="col-lg-6"
              key={portfolio.id}
              index={index}
            >
              <PortfolioCard portfolio={portfolio} />
            </FadeInStagger>
          ))}
        </div>
      </div>
    </div>
  );
}

export default PortfolioList;
