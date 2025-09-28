import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">
      <div className="logo">
        <img src="my-react-app/src/assets/react.svg" alt="Company Logo" width={40} height={40} />
        <h1>Insurance</h1>
      </div>
      <nav className="nav-links">
        <Link to="/">Home</Link>
        <Link to="/enterprise">Enterprise</Link>
        <Link to="/feature">Features</Link>
        <Link to="/contact">Contact</Link>
      </nav>
    </header>
  );
}

export default Header;
