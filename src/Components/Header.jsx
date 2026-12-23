
import React, { useState } from 'react'
import {
  FiSearch,
  FiUser,
  FiHeart,
  FiShoppingBag,
  FiMenu,
  FiX
} from "react-icons/fi";

function Header() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <section className='header' id='header'>

      <div className="Navbar">
        <a href="#" className="logo">VOGUE</a>
        <p>FASHION STORE</p>
      </div>

      <ul className={menuOpen ? "nav-links active" : "nav-links"}>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Home</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Shop</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Men</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Women</a></li>
        <li><a href="#" onClick={() => setMenuOpen(false)}>Contact</a></li>
      </ul>

      <div className="icons">
        <FiSearch />
        <FiUser />
        <FiHeart />

        <div className="cart-icon">
          <FiShoppingBag />
          <span>2</span>
        </div>
      </div>

      <button
        className="menu-toggle"
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label="Toggle navigation menu"
        aria-expanded={menuOpen}
      >
        {menuOpen ? <FiX /> : <FiMenu />}
      </button>

    </section>
  )
}

export default Header
