import imagelogo from "../../../assets/images/logo/logo.png";

function FooterBottom() {
  const getCurrentYear = () => {
    return new Date().getFullYear();
  };

  return (
    <>
      <div className="col-lg-6">
        <div className="aximo-footer-logo">
          <a href="">
            <img src={imagelogo} alt="Logo" />
          </a>
        </div>
      </div>
      <div className="col-lg-6">
        <div className="aximo-copywright one">
          <p>
            {" "}
            &copy; Copyright {getCurrentYear()}, All Rights Reserved by{" "}
            <a
              className="blinking-text"
              style={{ color: "#BFF747", opacity: 0.8 }}
              href="https://harsh-react-portfolio.vercel.app/"
              target="_blank"
              rel="noopener noreferrer"
            >
              Harsh Bharadiya
            </a>
          </p>
        </div>
      </div>
    </>
  );
}

export default FooterBottom;
