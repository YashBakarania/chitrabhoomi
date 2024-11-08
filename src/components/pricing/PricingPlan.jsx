import { useState } from "react";
import StarImg from "../../assets/images/v1/star2.png";
import FadeInStagger from "../animation/FadeInStagger";
import PricingCard from "./PricingCard";
const pricingPlanData = [
  {
    id: crypto.randomUUID(),
    title: "Bronze Package",
    price: [
      { id: 1, value: "15,500" },
      {
        id: 2,
        value: "16,500",
      },
    ],
    description:
      "Foundational content and management to boost visibility and audience engagement.",
    features: [
      "7 social media post ",
      "3 reels ",
      "Festival post or reels ",
      "Social media handling ",
      "₹ 1,000 paid boosting, Estimated reach and engagement 20,000 to 25,000 people",
    ],
    highlighted: false,
  },
  {
    id: crypto.randomUUID(),
    title: "Silver Package",
    price: [
      { id: 1, value: "20,000" },
      {
        id: 2,
        value: "21,500",
      },
    ],
    description:
      "Enhanced posts and promotion to strengthen reach and brand presence.",
    features: [
      "10 social media post",
      "4 reels ",
      "Festival post or reels ",
      "Social media handling ",
      "₹ 2,000 paid boosting, Estimated reach and engagement 50,000 to 55,000 people.",
    ],
    highlighted: true,
  },
  {
    id: crypto.randomUUID(),
    title: "Gold Package ",
    price: [
      { id: 1, value: "30,000" },
      {
        id: 2,
        value: "31,500",
      },
    ],
    description:
      "Comprehensive solution maximizing visibility, engagement, and social media impact.",
    features: [
      "15 social media post",
      "7 reels ",
      "Festival post or reels ",
      "Social media handling ",
      "₹ 3,000 paid boosting, Estimated reach and engagement 80,000 to 1,00,000 people",
    ],
    highlighted: false,
  },
];
function PricingPlan() {
  const frequencies = [
    { id: 1, label: "Annually" },
    { id: 2, label: "Monthly" },
  ];

  const [frequency, setFrequency] = useState(frequencies[0]);

  function handleChange(e) {
    if (e.target.checked) {
      setFrequency(frequencies[1]);
    } else {
      setFrequency(frequencies[0]);
    }
  }

  return (
    <div className="section aximo-section-padding3">
      <div className="container">
        <div className="aximo-pricing-title">
          <h2>
            Pick from one of our
            <span className="aximo-title-animation">
              ready packages
              <span className="aximo-title-icon">
                <img src={StarImg} alt="star" />
              </span>
            </span>
          </h2>
        </div>
        <div className="pricing-btn">
          <label>Billed monthly</label>
          <div className="toggle-btn">
            <input
              className="form-check-input btn-toggle price-deck-trigger"
              type="checkbox"
              onChange={handleChange}
            />
          </div>
          <label>Billed annually</label>
        </div>
        <div className="row" id="table-price-value">
          {pricingPlanData.map((plan, index) => (
            <FadeInStagger
              className="col-xl-4 col-md-6"
              key={plan.id}
              index={index}
            >
              <PricingCard plan={plan} frequency={frequency} />
            </FadeInStagger>
          ))}
        </div>
      </div>
    </div>
  );
}
export default PricingPlan;
