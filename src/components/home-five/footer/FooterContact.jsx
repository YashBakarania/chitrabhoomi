import BusinessPhone from "../../common/BusinessPhone";

function FooterContact() {
	return (
		<div className="aximo-footer-menu m-0">
			<div className="aximo-footer-title">
				<p>Contact us</p>
			</div>
			<div className="aximo-contact-info2 info3">
				<ul>
					<li>
						<BusinessPhone showIcon />
					</li>
					<li>
						<a href="mailto:example@gmail.com">
							<i className="icon-message"></i>
							example@gmail.com
						</a>
					</li>
					<li>
						<i className="icon-map"></i>
						Haward Street,10203 USA
					</li>
				</ul>
			</div>
		</div>
	);
}

export default FooterContact;
