import './Cards.scss';

// images
import Card1 from "../../assets/card1.png";
import Card2 from "../../assets/card2.png";
import Card3 from "../../assets/card3.png";
import Card4 from "../../assets/card4.png";
import Card5 from "../../assets/card5.png";
import Card6 from "../../assets/card6.png";
import Card7 from "../../assets/card7.png";
import Card8 from "../../assets/card8.png";

function Cards() {
  return (
    <>
      <div className="cards">
        {/* 1 */}
        <div className="cards__card">
          <img src={Card1} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Hassle-free time tracking</h3>
        </div>
        {/* 2 */}
        <div className="cards__card">
          <img src={Card2} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Perfect for freelancers</h3>
        </div>
        {/* 3 */}
        <div className="cards__card">
          <img src={Card3} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Useful insights and analytics</h3>
        </div>
        {/* 4 */}
        <div className="cards__card">
          <img src={Card4} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Quick export to CSV</h3>
        </div>
        {/* 5 */}
        <div className="cards__card">
          <img src={Card5} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Daily limits and notifications</h3>
        </div>
        {/* 6 */}
        <div className="cards__card">
          <img src={Card6} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Menubar extension</h3>
        </div>
        {/* 7 */}
        <div className="cards__card">
          <img src={Card7} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Playful customization</h3>
        </div>
        {/* 8 */}
        <div className="cards__card">
          <img src={Card8} alt="Card-img" className="cards__card__img" width={80} />
          <h3 className="cards__card__title">Unlimited projects</h3>
        </div>
      </div>
    </>
  )
}
export default Cards;