
import React from 'react'

import {
  FiArrowLeft,
  FiArrowRight,
  FiHeart,
  FiShoppingBag
} from 'react-icons/fi'

function Products() {
  return (
    <section className='products' id='products'>
      <div className="container">

        <div className="arrivals-header">

          <span className="section-subtitle">
            NEW ARRIVALS
          </span>

          <h2>Discover Our Latest Collection</h2>

          <p>
            Stay ahead of the fashion curve with our newest arrivals.
          </p>

          <div className="slider-arrows">
            <button>
              <FiArrowLeft />
            </button>

            <button>
              <FiArrowRight />
            </button>
          </div>

        </div>

        <div className="products-grid">

          <div className="product-card">

            <div className="product-image">

              <span className="product-badge">New</span>

              <div className="product-actions">
                <button>
                  <FiHeart />
                </button>

                <button>
                  <FiShoppingBag />
                </button>
              </div>

              <img src="/image.png" alt="Classic Blazer" />

            </div>

            <div className="product-info">
              <h3>Classic Blazer</h3>

              <div className="product-price">
                <span>$120.00</span>
                <del>$150.00</del>
              </div>
            </div>

          </div>
          <div className="product-card">

            <div className="product-image">

              <span className="product-badge">New</span>

              <div className="product-actions">
                <button>
                  <FiHeart />
                </button>

                <button>
                  <FiShoppingBag />
                </button>
              </div>

              <img src="/image.png" alt="Men's Knit Sweater" />

            </div>

            <div className="product-info">
              <h3>Men's Knit Sweater</h3>

              <div className="product-price">
                <span>$85.00</span>
                <del>$110.00</del>
              </div>
            </div>
          </div>

          <div className="product-card">

            <div className="product-image">

              <span className="product-badge">-20%</span>

              <div className="product-actions">
                <button>
                  <FiHeart />
                </button>

                <button>
                  <FiShoppingBag />
                </button>
              </div>

              <img src="/image.png" alt="Trench Coat" />

            </div>

            <div className="product-info">
              <h3>Trench Coat</h3>

              <div className="product-price">
                <span>$160.00</span>
                <del>$200.00</del>
              </div>
            </div>

          </div>
          <div className="product-card">

            <div className="product-image">

              <span className="product-badge">New</span>

              <div className="product-actions">
                <button>
                  <FiHeart />
                </button>

                <button>
                  <FiShoppingBag />
                </button>
              </div>

              <img src="/image.png" alt="Hoodie" />
            </div>
            <div className="product-info">
              <h3>Hoodie</h3>

              <div className="product-price">
                <span>$70.00</span>
              </div>
            </div>
          </div>
        </div>
        <div className="view-all">
          <button>
            View All Collection
            <FiArrowRight />
          </button>
        </div>
      </div>
    </section>
  )
}

export default Products
