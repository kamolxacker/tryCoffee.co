import './App.scss';

import Header from "./components/Header/Header";
import Hero from "./components/Hero/Hero";
import Main from "./components/Main/Main";
import Cards from "./components/Cards/Cards";
import Footer from "./components/Footer/Footer";

function App() {

  return (
    <>
      <div className="container">
          <Header/>
          <Hero/>
          <Main/>
          <Cards/>
          <Footer/>
      </div>
    </>
  )
}

export default App
