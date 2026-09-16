import ThreeD from "../../../assets/images/brands/Thumbnails/3d.png";
import Motion from "../../../assets/images/brands/Thumbnails/MG.png";
import Social from "../../../assets/images/brands/Thumbnails/SMP.png";

import FadeInStagger from "../../animation/FadeInStagger";
import PortfolioCard from "./PortfolioCard";

const portfolioListData = [
  {
    id: crypto.randomUUID(),
    title: "Bring Ideas to Life in 3D",
    description:
      "Transform concepts into immersive visuals with cutting-edge 3D animation services.",
    img: ThreeD,
    tolink: "/portfolio/3d",
  },
  {
    id: crypto.randomUUID(),
    title: "Motion that Speaks Volumes",
    description:
      "Dynamic visuals that captivate and communicate with style.",
    img: Motion,
    tolink: "/portfolio/motion",
  },
  {
    id: crypto.randomUUID(),
    title: "Scroll-Stopping Social Media Content",
    description:
      "Creative posts that drive engagement and elevate your brand",
    img: Social,
    tolink: "/portfolio/social-media",
  },
  {
    id: crypto.randomUUID(),
    title: "Scroll-Stopping Social Media Content",
    description:
      "Creative posts that drive engagement and elevate your brand",
    img: Social,
    tolink: "/portfolio/product-video",
  },
  {
    id: crypto.randomUUID(),
    title: "Scroll-Stopping Social Media Content",
    description:
      "Creative posts that drive engagement and elevate your brand",
    img: Social,
    tolink: "/portfolio/product-rendering",
  },
  {
    id: crypto.randomUUID(),
    title: "Scroll-Stopping Social Media Content",
    description:
      "Creative posts that drive engagement and elevate your brand",
    img: Social,
    tolink: "/portfolio/packaging",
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
