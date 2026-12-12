import "./Main.scss";

// images
import LeftApple from "../../assets/main_apple.svg";
import LeftMenyu from "../../assets/main_left-menyu.png";
import RightImg1 from "../../assets/main_right_img1.png";
import RightImg2 from "../../assets/main_right_img2.png";

function Main() {
  return (
    <>
      <main className="main">
        <div className="main__left">
          <img src={LeftApple} alt="img" className="main__left__img1" width={43} />
          <img src={LeftMenyu} alt="img" className="main__left__img2" width={260} />
        </div>
        <div className="main__right">
          <img src={RightImg1} alt="img" className="main__right__img1" width={199}/>
          <img src={RightImg2} alt="img" className="main__right__img2" width={373}/>
        </div>
      </main>
    </>
  );
}
export default Main;
