import Footer from "./component/Footer";
import Header from "./component/Header";

function Section() {
  return (
    <>
      <Header />
      <section className="section">
        <h3>Features</h3>
        <hr />
        <div className="features-grid">
          <div className="feature-card">
            <h4>Customizable UI</h4>
            <p>Adjust layouts, themes, and settings to suit your preferences.</p>
          </div>
          <div className="feature-card">
            <h4>Real-Time Data</h4>
            <p>Stay updated with live data synchronization across all devices.</p>
          </div>
          <div className="feature-card">
            <h4>Secure Platform</h4>
            <p>Your data is encrypted and stored with industry best practices.</p>
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default Section;
