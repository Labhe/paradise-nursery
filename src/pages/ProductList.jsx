import React from 'react';
import { useDispatch, useSelector } from 'react-redux';
import { addItem } from '../redux/CartSlice';

const plantsData = [
  {
    id: 1,
    name: 'Snake Plant',
    category: 'Indoor',
    price: 15.99,
    image: 'https://cdn.pixabay.com/photo/2021/01/22/06/04/snake-plant-5939187_640.jpg',
  },
  {
    id: 2,
    name: 'Peace Lily',
    category: 'Indoor',
    price: 18.99,
    image: 'https://cdn.pixabay.com/photo/2019/11/07/20/48/peace-lily-4609853_640.jpg',
  },
  {
    id: 3,
    name: 'Aloe Vera',
    category: 'Indoor',
    price: 12.49,
    image: 'https://cdn.pixabay.com/photo/2018/09/01/16/41/aloe-vera-3647438_640.jpg',
  },
  {
    id: 4,
    name: 'Lavender',
    category: 'Outdoor',
    price: 22.99,
    image: 'https://cdn.pixabay.com/photo/2020/05/03/13/09/lavender-5125269_640.jpg',
  },
  {
    id: 5,
    name: 'Sunflower',
    category: 'Outdoor',
    price: 10.99,
    image: 'https://cdn.pixabay.com/photo/2016/08/28/23/24/sunflower-1627193_640.jpg',
  },
  {
    id: 6,
    name: 'Hibiscus',
    category: 'Outdoor',
    price: 19.99,
    image: 'https://cdn.pixabay.com/photo/2019/07/11/15/32/hibiscus-4331080_640.jpg',
  },
  {
    id: 7,
    name: 'Fiddle Leaf Fig',
    category: 'Indoor',
    price: 34.99,
    image: 'https://cdn.pixabay.com/photo/2014/10/10/21/58/ficus-lyrata-484315_640.jpg',
  },
  {
    id: 8,
    name: 'Rose Bush',
    category: 'Outdoor',
    price: 27.50,
    image: 'https://cdn.pixabay.com/photo/2017/02/15/13/40/tulips-2069698_640.jpg',
  },
  {
    id: 9,
    name: 'Succulent Mix',
    category: 'Succulent',
    price: 14.99,
    image: 'https://cdn.pixabay.com/photo/2016/11/21/15/09/succulents-1845517_640.jpg',
  },
];

function ProductList() {
  const dispatch = useDispatch();
  const cartItems = useSelector((state) => state.cart.items);
  const categories = [...new Set(plantsData.map((plant) => plant.category))];

  const isItemInCart = (productId) => {
    return cartItems.some((item) => item.id === productId);
  };

  const handleAddToCart = (plant) => {
    if (!isItemInCart(plant.id)) {
      dispatch(addItem(plant));
    }
  };

  return (
    <div className="product-list-page">
      <div className="product-list-header">
        <h1>Our Plants Collection</h1>
        <p>Discover the perfect plant for your space 🌿</p>
      </div>

      {categories.map((category) => (
        <div key={category} className="category-section">
          <h2 className="category-title">
            <span className="category-icon">
              {category === 'Indoor' ? '🏠' : category === 'Outdoor' ? '☀️' : '🌵'}
            </span>
            {category} Plants
          </h2>
          <div className="products-grid">
            {plantsData
              .filter((plant) => plant.category === category)
              .map((plant) => (
                <div key={plant.id} className="product-card">
                  <div className="product-image-container">
                    <img src={plant.image} alt={plant.name} className="product-image" />
                    <span className="product-category-tag">{plant.category}</span>
                  </div>
                  <div className="product-info">
                    <h3 className="product-name">{plant.name}</h3>
                    <p className="product-price">${plant.price.toFixed(2)}</p>
                    <button
                      className={`add-to-cart-btn ${isItemInCart(plant.id) ? 'added' : ''}`}
                      onClick={() => handleAddToCart(plant)}
                      disabled={isItemInCart(plant.id)}
                    >
                      {isItemInCart(plant.id) ? '✓ Added to Cart' : '🛒 Add to Cart'}
                    </button>
                  </div>
                </div>
              ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export default ProductList;
