import BreadCrumb from "../components/common/Breadcrumb";
import ContactForm from "../components/contact/ContactForm";
import ContactInfo from "../components/contact/ContactInfo";
import GoogleMap from "../components/contact/GoogleMap";
import TwoColumnFaq from "../components/contact/TwoColumnFaq";

<script src="https://rylvo.com/widget.js" data-bot-id="bot_8f40043e7a7174f1" data-widget-token="rwt_cfeeb63cbfde4c83abcc830fffdd176b" async></script>

function ContactUs() {
	const location = {
		center: {
			lat: 22.241754,
			lng: 70.782175,
		},

		 
		zoom: 11,
	};
	return (
		<>
			<BreadCrumb title="Contact Us" />
			<ContactForm />
			<ContactInfo />
			{/* <GoogleMap location={location} /> */}
			<TwoColumnFaq />
		</>
	);
}

export default ContactUs;
