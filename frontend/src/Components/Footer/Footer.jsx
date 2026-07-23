// ./Components/Footer/Footer.jsx
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">
      <div className="footer-container">
        {/* Column 1 */}
        <div className="footer-section">
          <h2 className="footer-logo">🛒 MyShop</h2>
          <p className="footer-text">
            Best deals, fast delivery, secure shopping — your trusted eCommerce
            partner.
          </p>
        </div>

        {/* Column 2 */}
        <div className="footer-section">
          <h3 className="footer-title">Shop</h3>
          <ul>
            <li>
              <a href="#">Men Fashion</a>
            </li>
            <li>
              <a href="#">Women Fashion</a>
            </li>
            <li>
              <a href="#">Kids Store</a>
            </li>
            <li>
              <a href="#">Electronics</a>
            </li>
          </ul>
        </div>

        {/* Column 3 */}
        <div className="footer-section">
          <h3 className="footer-title">Support</h3>
          <ul>
            <li>
              <a href="#">Shipping & Return</a>
            </li>
            <li>
              <a href="#">Track Order</a>
            </li>
            <li>
              <a href="#">Payments</a>
            </li>
            <li>
              <a href="#">FAQs</a>
            </li>
          </ul>
        </div>

        {/* Column 4 */}
        <div className="footer-section">
          <h3 className="footer-title">Contact</h3>
          <ul>
            <li>📍 Mumbai, India</li>
            <li>📧 support@myshop.com</li>
            <li>📞 +91 98765 43210</li>
          </ul>
        </div>
      </div>

      <hr className="footer-divider" />

      <p className="footer-bottom">
        © {new Date().getFullYear()} MyShop — All Rights Reserved.
      </p>
    </footer>
  );
};

export default Footer;
