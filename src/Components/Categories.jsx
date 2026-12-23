
import React from 'react'
import { FiArrowRight } from 'react-icons/fi'

function Categories() {
  return (
    <section className='categories' id='categories'>
      <div className="container">

        <div className="categories-header">
          <span>EXPLORE OUR COLLECTION</span>
          <h2>Shop By Category</h2>
          <p>
            Discover our exclusive collections and find your perfect style.
          </p>
        </div>

        <div className="categories-grid">
          <div className="category-card">
            <img src="/image.png" alt="Women Collection" />

            <div className="category-info">
              <h3>Women</h3>
              <p>Discover the latest women's fashion.</p>

              <button>
                Explore Collection
                <FiArrowRight />
              </button>
            </div>
          </div>
          <div className="category-card">
            <img src="/image.png" alt="Men Collection" />

            <div className="category-info">
              <h3>Men</h3>
              <p>Find your style with our men's collection.</p>

              <button>
                Explore Collection
                <FiArrowRight />
              </button>
            </div>
          </div>
          <div className="category-card">
            <img src="/image.png" alt="Accessories Collection" />

            <div className="category-info">
              <h3>Accessories</h3>
              <p>Complete your look with unique accessories.</p>

              <button>
                Explore Collection
                <FiArrowRight />
              </button>
            </div>
          </div>

        </div>

      </div>
    </section>
  )
}

export default Categories
