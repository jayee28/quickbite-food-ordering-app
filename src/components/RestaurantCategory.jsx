import { useState } from "react";
import { useDispatch } from "react-redux";
import { addItems } from "../../utills/cartSlice";

const RestaurantCategory = ({ category }) => {
  const [isOpen, setIsOpen] = useState(false);

  const handleClick = () => {
    setIsOpen(!isOpen);
  };
  const dispatch = useDispatch();
  const handleAddToCart = () => {
    // Logic to add the item to the cart
    dispatch(addItems(category.items));
  };
  return (
    <div className="menu-category">
      <div
        className="category-header"
        onClick={handleClick}
      >
        <h2>
          {category.title} ({category.items.length})
        </h2>

        <span>{isOpen ? "▲" : "▼"}</span>
      </div>

      {isOpen &&
        category.items.map((item) => (
          <div className="menu-item" key={item.id}>
            <div>
              <h3>{item.name}</h3>

              <p>
                ₹{(item.price ?? item.defaultPrice) / 100}
              </p>

              <p>{item.description}</p>
            </div>

            <button className="add-btn" onClick={handleAddToCart}>
              Add +
            </button>
          </div>
        ))}
    </div>
  );
};

export default RestaurantCategory;