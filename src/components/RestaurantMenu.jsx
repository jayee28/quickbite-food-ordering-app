import useRestaurantMenu from "../../utills/useRestaurantMenu";
import Shimmer from "./Shimmer";
import RestaurantCategory from "./RestaurantCategory";
import { useParams } from "react-router-dom";

const RestaurantMenu = () => {
  const { resId } = useParams();
  const resInfo = useRestaurantMenu(resId);

  if (resInfo === null) {
    return <Shimmer />;
  }

  const { restaurantInfo, categories } = resInfo;

  const {
    name,
    cuisines,
    avgRating,
    costForTwoMessage,
  } = restaurantInfo;

  return (
    <main className="menu-container">
      <section className="menu-header">
        <h1>{name}</h1>
        <p>{cuisines.join(", ")}</p>
        <p>⭐ {avgRating}</p>
        <p>{costForTwoMessage}</p>
      </section>

      <section className="menu-categories">
        {categories.map((category) => (
          <RestaurantCategory
            key={category.title}
            category={category}
          />
        ))}
      </section>
    </main>
  );
};

export default RestaurantMenu;