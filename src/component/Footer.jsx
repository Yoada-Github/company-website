import { Link } from "react-router-dom";

function Footer() {
    return (
        <footer className="footer">
            <div className="footer-column">
                <h4>Features</h4>
                <nav>
                    <Link to="#">Cool Stuff</Link>
                    <Link to="#">Random Feature</Link>
                    <Link to="#">Team Feature</Link>
                </nav>
            </div>
            <div className="footer-column">
                <h4>Resources</h4>
                <nav>
                    <Link to="#">Resource</Link>
                    <Link to="#">Resource name</Link>
                </nav>
            </div>
            <div className="footer-column">
                <h4>About</h4>
                <nav>
                    <Link to="#">Team</Link>
                    <Link to="#">Locations</Link>
                </nav>
            </div>
        </footer>
    );
}

export default Footer;
