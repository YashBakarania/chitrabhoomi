import React from "react";
import BreadCrumb from "../../common/Breadcrumb";
import PortfolioDetails from "../single/PortfolioDetails";
import SavoraImg from "../../../assets/images/brands/Thumbnails/Savora.png";
import banner from "../../../assets/images/brands/Favora/Banner.png";
// import SavoraImg from "../brands/thumbnails/Savora.png";
import Projects from "../../home-one/projects";

const motion = () => {

    const data = {
        title: "Savora",
        description: "Exquisite beverages that blend elegance and exceptional taste for discerning palates.",
        // img: SavoraImg,
        details : {
            client: "Alfado Company,UK",
            date: "June",
            duration: "Two Months",
            cost: "50k USD",
            img : banner,
        },
        text : [
            {
                id: crypto.randomUUID(),
                title: "Concept Development",
                text: "Based on the market research findings, the design team began developing conceptual designs for the smart thermostat. They brainstormed ideas, created mood boards, and explored various design directions.",
            },
            {
                id: crypto.randomUUID(),
                title: "Manufacturing and Production",
                text: "Once the design was finalized, the project transitioned to the manufacturing phase. Materials, suppliers, and production processes were carefully selected to ensure quality and cost-effectiveness.",
            },
            {
                id: crypto.randomUUID(),
                title: "Success and Impact",
                text: "The smart home thermostat quickly gained popularity and was well-received in the market. The project was a success, benefiting both the company and the environment.",
            },
        ]
    }

  return (
    <>
      <BreadCrumb title="Motion Graphics" />
      <PortfolioDetails data={data} />
      {/* <Projects /> */}
    </>
  );
};

export default motion;
