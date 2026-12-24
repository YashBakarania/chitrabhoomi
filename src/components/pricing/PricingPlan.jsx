import { useState } from "react";
import StarImg from "../../assets/images/v1/star2.png";
import PricingCard from "./PricingCard";
import "./pricing.css";

const plans = [
	{ id: "basic", name: "Basic Growth Plan", price: "₹25,000" },
	{ id: "standard", name: "Standard Engagement Plan", price: "₹35,000" },
	{ id: "premium", name: "Premium Brand Domination Plan", price: "₹50,000" },
];

// Each row follows the package order in the monthly rate sheet.
const services = [
	["Creative posts", "6 per month", "10 per month", "15 per month"],
	["Instagram Reels", "1 per month", "2 per month", "4 per month"],
	["Engaging stories", "6 per month", "10 per month", "15 per month"],
	["Festival posts", "Major festivals", "Major festivals", "Major festivals"],
	[
		"Page management",
		"Daily monitoring and basic replies",
		"Daily monitoring and engagement replies",
		"Daily monitoring, DMs and community engagement",
	],
	["Display picture (Facebook & Instagram)", "Branded design", "Branded design", "High-end branding"],
	[
		"Social media setup",
		"Bio optimization and highlight covers",
		"Full profile optimization",
		"Complete optimization and highlight covers",
	],
	[
		"Monthly calendar",
		"Pre-planned content schedule",
		"Pre-planned content schedule",
		"Detailed content plan with posting times",
	],
	["Facebook cover design", "1 per month", "2 per month", "Weekly updates"],
	[
		"Full month report",
		"Insights and performance summary",
		"Insights with recommendations",
		"In-depth analytics with growth strategies",
	],
	[
		"Marketing strategy",
		"Monthly growth suggestions",
		"Detailed quarterly plan",
		"Monthly plan and quarterly review",
	],
	["Meta Ads campaigns", "1 per month", "3 per month", "3 per month"],
	[
		"Followers campaign",
		"Not included",
		"Organic and paid growth strategy",
		"Aggressive organic and paid growth",
	],
	["Competitor analysis", "Once per month", "Twice per month", "Weekly"],
	[
		"Bonus add-ons",
		"Hashtag research",
		"Dual-language captions and trend-based posts",
		"Video shoots, motion graphics, SEO and influencer collaborations",
	],
];

function PricingPlan() {
	const [selected, setSelected] = useState(plans[0].id);

	return (
		<section className="monthly-plans container" aria-labelledby="plans-title">
			<div className="monthly-plans-intro">
				<h2 id="plans-title">
					Social media packages <img src={StarImg} alt="" />
				</h2>
				<p>Monthly prices exclude taxes and Meta ad spend.</p>
			</div>

			<div className="plan-options" role="group" aria-label="Choose a monthly plan to view">
				{plans.map((plan) => (
					<PricingCard
						key={plan.id}
						plan={plan}
						active={selected === plan.id}
						onSelect={() => setSelected(plan.id)}
					/>
				))}
			</div>

			<table className="plan-comparison" id="plan-comparison" aria-label="Monthly social media packages">
				<thead>
					<tr>
						<th scope="col">Service</th>
						{plans.map(({ id, name, price }) => (
							<th scope="col" key={id} data-selected={selected === id}>
								<span className="plan-name">{name}</span>
								<span className="plan-rate">{price} <small>/ month</small></span>
							</th>
						))}
					</tr>
				</thead>
				<tbody>
					{services.map(([service, ...details]) => (
						<tr key={service}>
							<th scope="row">{service}</th>
							{plans.map(({ id }, index) => (
								<td key={id} data-selected={selected === id}>{details[index]}</td>
							))}
						</tr>
					))}
				</tbody>
			</table>
		</section>
	);
}

export default PricingPlan;
