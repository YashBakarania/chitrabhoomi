function PricingCard({ plan, active, onSelect }) {
	return (
		<button
			type="button"
			className="plan-option"
			aria-pressed={active}
			aria-controls="plan-comparison"
			aria-label={`${plan.name}, ${plan.price} per month`}
			onClick={onSelect}
		>
			<span>{plan.name.split(" ")[0]}</span>
			<strong>{plan.price}</strong>
		</button>
	);
}

export default PricingCard;
