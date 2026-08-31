import { useEffect, useState } from 'react';
import RestaurantCard, { withPromotedLabel} from "./RestaurentCard";
import Shimmer from './Shimmer.jsx';
import Search from './Search.jsx';
import { Link } from 'react-router-dom';

const Body = () =>{
const [resList, setResList] =  useState([])
const [allRestaurants, setAllRestaurants] = useState([]);
const RestaurantCardWithPromoted = withPromotedLabel(RestaurantCard);


useEffect(()=>{
  fetchData()
},[])

const fetchData = async ()=>{
    console.log("fetchData called")
    const data = await fetch("https://www.swiggy.com/dapi/restaurants/list/v5?lat=22.56430&lng=88.36930&is-seo-homepage-enabled=true&page_type=DESKTOP_WEB_LISTING")
    const json = await data.json();
    const restaurants = json?.data?.cards[1]?.card?.card?.gridElements?.infoWithStyle?.restaurants

    const restaurantInfo = restaurants.map(
      (restaurant) => restaurant.info
    );

    setAllRestaurants(restaurantInfo);
    setResList(restaurantInfo);
  }

  return resList.length === 0 ? (
    <Shimmer />
  ):(
    <div className="body">
      <div className="filter-container">
        <Search allRestaurants={allRestaurants} setResList={setResList}/>
        <button className="filter-btn" onClick={()=>{
            const updatedList = resList.filter(({avgRating})=> avgRating>4.4)
            setResList(updatedList)
        }}>Top Rated Restaurants</button>
      </div>
      
      <main className="main-container">
        <h2 className="section-title">Popular Restaurants</h2>
        <div className="restaurant-container">
          {resList.map((restaurant) => (
            <Link
              className="restaurant-link"
              key={restaurant.id}
              to={`/restaurants/${restaurant.id}`}
            >
              {restaurant.avgRating >4.5 ? <RestaurantCardWithPromoted resData={restaurant}/> : <RestaurantCard resData={restaurant} />}
              
            </Link>
          ))}
        </div>
      </main>
      
    </div>
    
    
  )
}

export default Body