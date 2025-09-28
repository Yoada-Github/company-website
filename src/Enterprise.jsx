import React from 'react';
import Footer from './component/Footer';
import Header from './component/Header';
import { Link } from 'react-router-dom';

function Enterprise() {
  return (
    <>
      <Header />
      <div className="enterprise">
        <h1>Enterprise Solutions</h1>
        <p>
          We provide scalable, secure, and customizable enterprise solutions tailored to your business needs. Our platform ensures performance, reliability, and integration flexibility to drive your success.
          We provide scalable, secure, and customizable enterprise solutions tailored to your business needs. Our platform ensures performance, reliability, and integration flexibility to drive your success.
          We provide scalable, secure, and customizable enterprise solutions tailored to your business needs. Our platform ensures performance, reliability, and integration flexibility to drive your success.
        </p>
        <Link to="/contact" className="enterprise-link">
          Contact Us
        </Link>
      </div>
      <Footer />
    </>
  );
}

export default Enterprise;
