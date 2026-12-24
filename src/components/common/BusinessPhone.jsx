const phoneNumber = "+91 92747 63201";
const phoneLink = `tel:${phoneNumber.replace(/\s/g, "")}`;

function BusinessPhone({ showIcon = false, className, style }) {
	return (
		<a href={phoneLink} className={className} style={style}>
			{showIcon && <i className="icon-phone" aria-hidden="true" />}
			{phoneNumber}
		</a>
	);
}

export default BusinessPhone;
