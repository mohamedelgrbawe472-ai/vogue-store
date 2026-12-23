
import React from 'react'
import { FiArrowRight } from 'react-icons/fi'

function Hero() {
  return (
    <section className='hero' id='hero'>
      <div className="container">

        <div className="hero-content">

          <div className="hero-text">
            <span className="hero-subtitle">
              NEW COLLECTION
            </span>
            <h2>Elevate Your Style</h2>
            <p>
              Discover the latest fashion trends
              and express your unique style.
            </p>
            <div className="shop">
              <button>
                Shop Now
                <FiArrowRight />
              </button>
            </div>
            <div className="hero-dots">
              <span></span>
              <span></span>
              <span></span>
            </div>
          </div>
          <div className="hero-image">
            <img
              src="/image.png"
              alt="New Fashion Collection"
            />
          </div>
        </div>
      </div>
    </section>
  )
}

export default Hero
