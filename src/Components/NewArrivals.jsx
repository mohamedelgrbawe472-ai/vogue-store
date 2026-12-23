
import { FiHeart, FiShoppingCart } from "react-icons/fi";

function NewArrivals() {

  const products = [
    {
      id: 1,
      name: "Classic Sneakers",
      price: 59,
      image: "/image.png",
    },
    {
      id: 2,
      name: "Leather Bag",
      price: 75,
      image: "/image.png",
    },
    {
      id: 3,
      name: "Classic Watch",
      price: 89,
      image: "/image.png",
    },
    {
      id: 4,
      name: "Sunglasses",
      price: 35,
      image: "/image.png",
    },
  ];

  return (
    <section className="new-arrivals" id="new-arrivals">
      <div className="container">

        <div className="new-arrivals-header">
          <div>
            <span>NEW ARRIVALS</span>
            <h2>Latest Products</h2>
          </div>

          <a href="#">View All</a>
        </div>

        <div className="products-grid">

          {products.map((product) => (
            <div className="product-card" key={product.id}>

              <div className="product-image">
                <img src={product.image} alt={product.name} />

                <span className="new-badge">NEW</span>

                <button className="favorite-btn">
                  <FiHeart />
                </button>
              </div>

              <div className="product-info">
                <h3>{product.name}</h3>

                <div className="product-bottom">
                  <span>${product.price}.00</span>

                  <button className="cart-btn">
                    <FiShoppingCart />
                    Add to Cart
                  </button>
                </div>
              </div>

            </div>
          ))}

        </div>
      </div>
    </section>
  )
}

export default NewArrivals
