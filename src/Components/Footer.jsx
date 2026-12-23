
import React from 'react'
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaYoutube,
  FaPinterestP,
  FaCcVisa,
  FaCcMastercard,
  FaCcPaypal,
  FaApplePay
} from "react-icons/fa";

import { FiChevronRight, FiMail } from "react-icons/fi";

function Footer() {
  return (
    <footer className="footer">
      <div className="container">

        <div className="footer-content">

          {/* Brand Section */}
          <div className="footer-brand">
            <a href="#" className="footer-logo">VOGUE</a>
            <span className="brand-subtitle">FASHION STORE</span>

            <p>
              Discover the latest fashion trends
              and elevate your style with Vogue.
            </p>

            <div className="social-links">
              <a href="#" aria-label="Facebook"><FaFacebookF /></a>
              <a href="#" aria-label="Instagram"><FaInstagram /></a>
              <a href="#" aria-label="Twitter"><FaTwitter /></a>
              <a href="#" aria-label="YouTube"><FaYoutube /></a>
              <a href="#" aria-label="Pinterest"><FaPinterestP /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="footer-links">
            <h3>Quick Links</h3>

            <ul>
              <li><a href="#"><FiChevronRight /> Home</a></li>
              <li><a href="#"><FiChevronRight /> Shop</a></li>
              <li><a href="#"><FiChevronRight /> About</a></li>
              <li><a href="#"><FiChevronRight /> Projects</a></li>
              <li><a href="#"><FiChevronRight /> Contact</a></li>
            </ul>
          </div>

          {/* Customer Service */}
          <div className="footer-links">
            <h3>Customer Service</h3>

            <ul>
              <li><a href="#"><FiChevronRight /> Help Center</a></li>
              <li><a href="#"><FiChevronRight /> Shipping Info</a></li>
              <li><a href="#"><FiChevronRight /> Returns & Exchanges</a></li>
              <li><a href="#"><FiChevronRight /> FAQs</a></li>
              <li><a href="#"><FiChevronRight /> Track Your Order</a></li>
            </ul>
          </div>
          <div className="footer-newsletter">
            <h3>Newsletter</h3>

            <p>
              Subscribe to get special offers
              and the latest news.
            </p>

            <div className="newsletter-form">
              <div className="email-input">
                <FiMail />
                <input
                  type="email"
                  placeholder="Your Email Address"
                />
              </div>

              <button type="button">Subscribe</button>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="footer-bottom">

          <p>
            © 2026 <span>Vogue.</span> All rights reserved.
          </p>

          <div className="payment-methods">
            <FaCcVisa />
            <FaCcMastercard />
            <FaCcPaypal />
            <FaApplePay />
          </div>

        </div>

      </div>
    </footer>
  )
}

export default Footer
