import { useForm } from "react-hook-form";
import emailjs from "@emailjs/browser";
import ContactThumb from "../../assets/images/contact/contact-thumb.png";
import Star2Img from "../../assets/images/v1/star2.png";
import FadeInRight from "../animation/FadeInRight";
import Field from "../common/Field";
import { useState } from "react";

function ContactForm() {
	const {
		register,
		handleSubmit,
		formState: { errors },
		reset
	} = useForm();

	const [buttonText, setButtonText] = useState("Send message");
	const [isButtonDisabled, setIsButtonDisabled] = useState(false);

	const submitForm = (formData) => {
		setButtonText("Sending Response...");
		setIsButtonDisabled(true);

		const templateParams = {
			name: formData.name,
			email: formData.email,
			phone: formData.phone,
			message: formData.message,
		};

		console.log("Submit Form Data = ", formData);
		emailjs
			.send(import.meta.env.VITE_SERVICE_ID, import.meta.env.VITE_TEMPLATE_ID, templateParams, {
				publicKey: import.meta.env.VITE_PUBLIC_KEY_ID,
			})
			.then(
				(response) => {
					console.log("SUCCESS!", response.status, response.text);
					setButtonText("Message Sent Successfully");
					setTimeout(() => {
						setButtonText("Send message");
						setIsButtonDisabled(false);
					}, 5000);
					reset({
						name: '',
						email: '',
						phone: '',
						message: ''
					});
				},
				(err) => {
					console.log("FAILED...", err);
					setButtonText("Send message");
					setIsButtonDisabled(false);
				}
			);
	};

	return (
		<div className="section aximo-section-padding">
			<div className="container">
				<div className="row">
					<div className="col-lg-8">
						<div className="aximo-section-title">
							<h2>
								<span className="aximo-title-animation">
									Contact us for a
									<span className="aximo-title-icon">
										<img src={Star2Img} alt="Star" />
									</span>
								</span>
								personal experience
							</h2>
						</div>
					</div>
				</div>

				<div className="row">
					<div className="col-lg-5 order-lg-2">
						<FadeInRight className="aximo-contact-thumb ">
							<img src={ContactThumb} alt="Contact Thumb" />
						</FadeInRight>
					</div>
					<div className="col-lg-7">
						<div className="aximo-main-form">
							<form onSubmit={handleSubmit(submitForm)}>
								<div className="aximo-main-field">
									<Field label="Your Name" error={errors.name}>
										<input
											{...register("name", { required: "Name is required." })}
											type="name"
											name="name"
											id="name"
										/>
									</Field>
								</div>
								<div className="aximo-main-field">
									<Field label="Enter email address" error={errors.email}>
										<input
											{...register("email", { required: "Email is required." })}
											type="email"
											name="email"
											id="email"
										/>
									</Field>
								</div>
								<div className="aximo-main-field">
									<Field label="Enter Phone Number" error={errors.phone}>
										<input
											{...register("phone", { required: "Phone is required." })}
											type="phone"
											name="phone"
											id="phone"
											onKeyPress={(e) => {
												if (!/[0-9]/.test(e.key)) {
													e.preventDefault();
												}
											}}
										/>
									</Field>
								</div>
								<div className="aximo-main-field">
									<Field label="Write your message here..." error={errors.message}>
										<textarea
											{...register("message", { required: "Message is required." })}
											name="message"
										></textarea>
									</Field>
								</div>
								<button id="aximo-main-btn" type="submit" disabled={isButtonDisabled}>
									{buttonText}
								</button>
							</form>
						</div>
					</div>
				</div>
			</div>
		</div>
	);
}

export default ContactForm;
