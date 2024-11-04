import { Link } from "react-router-dom";
import Logo from "../../../assets/images/logo/logo.png";
// import Logo from "/src/assets/images/logo/emblem.svg";
function HeaderLogo() {
	return (
		<div className="brand-logo">
			<Link to="/">
				{/* <img src={Logo} alt="Logo" className="light-version-logo" /> */}
			</Link>
		</div>
	);
}

export default HeaderLogo;
