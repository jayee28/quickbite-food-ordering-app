import {CDN_URL} from "../../utills/constants"
const RestaurantCard = ({ resData }) => {
  const {
    name,
    cloudinaryImageId,
    locality,
    areaName,
    costForTwo,
    cuisines,
    avgRating,
    totalRatingsString,
    sla: { slaString, lastMileTravelString },
  } = resData;

  return (
    <div className="restaurant-card">
      <div className="restaurant-image-container">
        <img
          className="restaurant-image"
          src={CDN_URL + cloudinaryImageId}
          alt={name}
        />

        <span className="cost-badge">{costForTwo}</span>
      </div>

      <div className="restaurant-info">
        <div className="restaurant-heading">
          <h3>{name}</h3>

          <span className="restaurant-rating">
            ★ {avgRating}
          </span>
        </div>

        <p className="cuisine">
          {cuisines.join(", ")}
        </p>

        <p className="restaurant-location">
          📍 {locality || areaName}
        </p>

        <div className="restaurant-details">
          <span>⏱ {slaString}</span>
          <span>🛵 {lastMileTravelString}</span>
        </div>

        <p className="total-ratings">
          {totalRatingsString} ratings
        </p>
      </div>
    </div>
  );
};

export const withPromotedLabel = (RestaurantCard) => {
  return (props) => {
    return (
      <div className="promoted-card-wrapper">
        <span className="promoted-label">Promoted</span>

        <RestaurantCard {...props} />
      </div>
    );
  };
};

export default RestaurantCard