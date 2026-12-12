import './Header.scss';

// images
import Logo from "../../assets/logo.svg";
import Apple from "../../assets/apple.svg";

function Header() {
  return (
    <>
      <header className="header">
        <img src={Logo} alt="logo" className="header__logo" width={120} />
        <ul className="header__list">
          <li className="header__list__item"><a href="#" className="header__list__item__link">Contact</a></li>
          <li className="header__list__item"><a href="#" className="header__list__item__link">Twitter</a></li>
          <li className="header__list__item"><a href="#" className="header__list__item__download"><img src={Apple} alt="Apple" width={19} />Download for Mac</a></li>
        </ul>
      </header>
    </>
  )
}
export default Header;