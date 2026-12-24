import BreadCrumb from "../components/common/Breadcrumb";
import AutoSlider from "../components/home-one/auto-slider";
import PricingFaq from "../components/pricing/PricingFaq";
import PricingPlan from "../components/pricing/PricingPlan";

function Pricing() {
	return (
		<main className="pricing-page">
			<BreadCrumb title="Pricing" />
			<PricingPlan />
			<PricingFaq />
			<AutoSlider />
		</main>
	);
}

export default Pricing;
