import './Footer.scss';

// images
import Apple from "../../assets/hero-apple.svg"

function Footer() {
  return (
    <>
      <footer className="footer">
        <a href="#" className="footer__download"><img src={Apple} alt="Apple" width={18} />Download for Mac</a>
        <span className="footer__emoji">❤️</span>
        <h3 className="footer__title">Made by freelancers for freelancers</h3>
        <a href="" className="footer__link">Developed in Amsterdam in 2022</a>
      </footer>
    </>
  )
}
export default Footer;