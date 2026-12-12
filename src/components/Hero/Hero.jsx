import './Hero.scss';

// images
import WhiteApple from "../../assets/hero-apple.svg";
import P from "../../assets/hero-p.svg";
import Triangle from "../../assets/hero_item.png"

function Hero() {
  return (
    <>
      <div className="hero">
        <h1 className="hero__title">A tiny time tracker for your next big project</h1>
        <div className="hero__item">
          <a href="#" className="hero__item__download"><img src={WhiteApple} alt="Apple" width={18} />Download for Mac</a>
          <a href="#" className="hero__item__p">
            <img className="hero__item__p__img" src={P} alt="P" width={31} />

            <ul className="hero__item__p__list1">
              <li className="hero__item__p__list1__item1">FEATURED ON</li>
              <li className="hero__item__p__list1__item2">Product Hunt</li>
            </ul>

            <ul className="hero__item__p__list2">
              <li className="hero__item__p__list2__item1"><img src={Triangle} alt="triangle" width={11} /></li>
              <li className="hero__item__p__list2__item2">531</li>
            </ul>

          </a>
        </div>
      </div>
    </>
  )
}
export default Hero;