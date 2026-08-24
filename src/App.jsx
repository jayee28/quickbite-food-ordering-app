import "./App.css";

const Header = () =>{
  return(
    <div className="Header">
      <div className="logo-container">
        <img className="logo"  src="https://static.vecteezy.com/system/resources/thumbnails/053/762/082/small_2x/food-delivery-catering-fast-food-logo-icon-free-vector.jpg" alt="Food delivery logo" />
      </div>
      <div className="nav-items">
        <ul>
          <li>Home</li>
          <li>About Us</li>
          <li>Contact Us</li>
          <li>Cart</li>
        </ul>
      </div>
    </div>
  )
}

 const restaurantList = [
  {
    id: "1221909",
    name: "Mezban Restaurant Shakespeare Sarani",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/10/26/1274a4c7-486d-4675-816d-705e5883b4fc_1221909 (1).jpg",
    locality: "Central Kolkata",
    costForTwo: "₹400 for two",
    cuisines: ["Biryani", "North Indian", "Mughlai", "Tandoor"],
    avgRating: 4.3,
    totalRatingsString: "2.8K+",
    offer: "50% OFF",
    sla: {
      slaString: "15-20 mins",
      lastMileTravelString: "3.7 km",
    },
  },
  {
    id: "25142",
    name: "The Palm - Hotel Pan Asia Continental",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/9/8/73113cd7-7a7d-47bc-8f70-ad9f2e914c56_25142.jpg",
    locality: "Paddapukur",
    costForTwo: "₹800 for two",
    cuisines: ["Continental", "Italian", "Pastas", "Salads"],
    avgRating: 4.4,
    totalRatingsString: "3.6K+",
    offer: "50% OFF",
    sla: {
      slaString: "30-40 mins",
      lastMileTravelString: "4.3 km",
    },
  },
  {
    id: "911455",
    name: "Bhikaram Chandmal",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2024/6/19/63527176-0b78-4482-947c-b027d62ad4ca_911455.JPG",
    locality: "Esplanade",
    costForTwo: "₹250 for two",
    cuisines: ["Desserts", "Sweets"],
    avgRating: 4.2,
    totalRatingsString: "2.1K+",
    offer: "50% OFF",
    sla: {
      slaString: "25-30 mins",
      lastMileTravelString: "3.0 km",
    },
  },
  {
    id: "407661",
    name: "Burger King",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/18/3079cc60-8ee1-4306-8390-fc436f9dc9d5_407661.jpg",
    locality: "New Market",
    costForTwo: "₹350 for two",
    cuisines: ["Burgers", "American"],
    avgRating: 4.3,
    totalRatingsString: "22K+",
    offer: "Special Items",
    sla: {
      slaString: "20-25 mins",
      lastMileTravelString: "2.9 km",
    },
  },
  {
    id: "8912",
    name: "Subway",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/12/62df7565-a4a9-4007-8153-bfe000d91f88_8912.jpg",
    locality: "Park Street",
    costForTwo: "₹350 for two",
    cuisines: ["Sandwich", "Salads", "Wraps", "Healthy Food"],
    avgRating: 4.2,
    totalRatingsString: "24K+",
    offer: "30% OFF",
    sla: {
      slaString: "15-20 mins",
      lastMileTravelString: "3.0 km",
    },
  },
  {
    id: "801990",
    name: "KFC",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2026/7/1/3867679a-61d1-44c9-9877-aaf3ef62f663_801990.JPG",
    locality: "Sarat Bose Road",
    costForTwo: "₹400 for two",
    cuisines: ["Burgers", "Fast Food", "Rolls & Wraps"],
    avgRating: 4.5,
    totalRatingsString: "5.7K+",
    offer: "50% OFF",
    sla: {
      slaString: "35-40 mins",
      lastMileTravelString: "6.1 km",
    },
  },
  {
    id: "356384",
    name: "Griddle's - Burgers, Rolls & Bowls",
    cloudinaryImageId: "k3ecw3ye82yrb7aotuwf",
    locality: "Burrabazar",
    costForTwo: "₹400 for two",
    cuisines: ["Burgers", "Rolls & Wraps", "Continental"],
    avgRating: 4.4,
    totalRatingsString: "2.8K+",
    offer: "70% OFF",
    sla: {
      slaString: "15-20 mins",
      lastMileTravelString: "2.1 km",
    },
  },
  {
    id: "34785",
    name: "The Belgian Waffle Co.",
    cloudinaryImageId:
      "RX_THUMBNAIL/IMAGES/VENDOR/2025/6/16/7a0dac22-0402-43ba-9405-8aea2ebac2f5_34785.jpg",
    locality: "Allenby Road",
    costForTwo: "₹200 for two",
    cuisines: ["Waffle", "Desserts", "Ice Cream"],
    avgRating: 4.5,
    totalRatingsString: "13K+",
    offer: "20% OFF",
    sla: {
      slaString: "30-35 mins",
      lastMileTravelString: "4.1 km",
    },
  },
];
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

  const CDN_URL =
    "https://media-assets.swiggy.com/swiggy/image/upload/";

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

const Body = () =>{
  return(
    <div className="body">
      <div className="search">Search</div>
      <main className="main-container">
        <h2 className="section-title">Popular Restaurants</h2>
        <div className="restaurant-container">
          {restaurantList.map((restaurant) => {
            return (
              <RestaurantCard
                key={restaurant.id}
                resData={restaurant}
              />
            );
          })}
        </div>
      </main>
    </div>
  )
}

const AppLayout = () =>{
  return (
    <div className="app">
      {/* Header */}
      <Header/>
      <Body/>
    </div>
  )
}


export default AppLayout
