import BreadCrumb from "../components/common/Breadcrumb";
import AutoSlider from "../components/home-one/auto-slider";
import Testimonial from "../components/home-one/testimonial";
import PricingFaq from "../components/pricing/PricingFaq";
import PricingPlan from "../components/pricing/PricingPlan";

<script src="https://rylvo.com/widget.js" data-bot-id="bot_8f40043e7a7174f1" data-widget-token="rwt_cfeeb63cbfde4c83abcc830fffdd176b" async></script>

function Pricing() {
	return (
		<>
			<BreadCrumb title="Pricing" />
			<PricingPlan />
{/* <Testimonial /> */}
			<AutoSlider />
			<PricingFaq />
		</>
	);
}

export default Pricing;
