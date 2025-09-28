import React from 'react';
import Footer from './component/Footer';
import Header from './component/Header';

function Home() {
  return (
    <>
      <Header />
      <div className="home">
        <h1>Insurance Company</h1>
        <h5>Commercial Website</h5>
        <p>
          Lorem ipsum dolor sit amet, consectetur adipisicing elit.<br />
          Rem excepturi iure quia nihil quos sunt est corporis vero.<br />
          Error dolores vero vel temporibus maiores amet saepe magni eligendi, repellat fugit!
        </p>
        <button className="home-btn">Get Started</button>
      </div>
      <Footer />
    </>
  );
}

export default Home;
