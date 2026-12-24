import { Link } from "react-router-dom";
import ArrowRightImg from "../../assets/images/icon/arrow-right.svg";
import QuestionImg from "../../assets/images/icon/question.svg";

const questions = [
	{
		question: "When is payment due?",
		answer: "Payment is due in advance each month.",
	},
	{
		question: "Do prices include taxes and Meta ad spend?",
		answer: "No. Taxes and your budget for Meta ads are separate from the monthly package price.",
	},
	{
		question: "How long should I commit to a plan?",
		answer: "We recommend at least three months for the best results.",
	},
];

function PricingFaq() {
	return (
		<section className="container plan-terms" aria-labelledby="terms-title">
			<div className="row">
				<div className="col-lg-5">
					<h2 id="terms-title">Package terms</h2>
					<Link className="aximo-errors-btn contact-us" to="/contact-us">
						Contact us
						<span>
							<img src={ArrowRightImg} alt="" />
						</span>
					</Link>
				</div>
				<div className="col-lg-7">
					<div className="aximo-accordion-normal-wrap m_top_responsive">
						{questions.map(({ question, answer }) => (
							<div key={question} className="aximo-accordion-normal-item">
								<div className="aximo-accordion-normal-icon">
									<img src={QuestionImg} alt="" />
								</div>
								<div className="aximo-accordion-normal-data">
									<h3>{question}</h3>
									<p>{answer}</p>
								</div>
							</div>
						))}
					</div>
				</div>
			</div>
		</section>
	);
}

export default PricingFaq;
