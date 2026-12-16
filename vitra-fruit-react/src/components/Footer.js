import React from 'react';

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-content">
          <div className="footer-col">
            <div className="footer-cols">
              <div className="footer-group">
                <h4>Customer Service</h4>
                <ul>
                  <li><a href="/account.html">My account</a></li>
                  <li><a href="/contact.html">Contact Us</a></li>
                  <li><a href="/faq.html">FAQ</a></li>
                  <li><a href="/shipping.html">Shipping Costs</a></li>
                </ul>
              </div>
              <div className="footer-group">
                <h4>Company</h4>
                <ul>
                  <li><a href="/our-story.html">Our Story</a></li>
                  <li><a href="/catalog.html">Product Catalogue</a></li>
                  <li><a href="/terms.html">Terms and Conditions</a></li>
                  <li><a href="/privacy.html">Privacy Policy</a></li>
                </ul>
              </div>
            </div>
            <a
              className="footer-social-link"
              href="https://www.instagram.com/vitrafruits/"
              target="_blank"
              rel="noreferrer"
              aria-label="VitraFruits Instagram"
            >
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5A4.25 4.25 0 0 0 16.25 3.5h-8.5Zm9.75 2.5a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z" />
              </svg>
              <span>@Vitrafruits</span>
            </a>
          </div>
        </div>
        <div className="footer-bottom">
          <p>
            <span>&copy; {currentYear} VitraFruits. All Rights Reserved.</span>
            <span className="footer-bottom-dot" aria-hidden="true">&middot;</span>
            <span>Developed by Wanda Shabangu</span>
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
