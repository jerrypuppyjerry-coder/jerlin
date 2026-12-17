import React, { useState } from "react";
import "./App.css";

function App() {
  const [slide, setSlide] = useState(0);

  const titles = ["ABSTRACT", "CREATIVE", "FUTURE", "DESIGN"];

  const nextSlide = () => {
    setSlide((slide + 1) % titles.length);
  };

  const prevSlide = () => {
    setSlide((slide - 1 + titles.length) % titles.length);
  };

  return (
    <div className="main">

      <header>
        <div className="logo">△</div>

        <nav>
          <a href="#about">About</a>
          <a href="#news">News</a>
          <a href="#projects">Projects</a>
          <a href="#contacts">Contacts</a>
        </nav>
      </header>

      <button className="arrow left" onClick={prevSlide}>
        ❮
      </button>

      <div className="content">
        <div className="art"></div>

        <h1>{titles[slide]}</h1>

        <div className="line"></div>

        <p>DESIGNING FOR THE FUTURE</p>

        <button className="join">JOIN US</button>
      </div>

      <button className="arrow right" onClick={nextSlide}>
        ❯
      </button>

      <div className="dots">
        {titles.map((item, index) => (
          <span
            key={index}
            className={slide === index ? "active" : ""}
            onClick={() => setSlide(index)}
          ></span>
        ))}
      </div>

    </div>
  );
}

export default App;