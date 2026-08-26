import { useState } from 'react';
import RestaurantCard from "./RestaurentCard";
import  restaurantList from '../../utills/restlist.jsx'

const Body = () =>{
const [resList, setResList] =  useState(restaurantList)
  return(
    <div className="body">
      <div className="filter">
        <button className="filter-btn" onClick={()=>{
            const updatedList = restaurantList.filter(({avgRating})=> avgRating>4.4)
            setResList(updatedList)
        }}>Top Rated Restaurants</button>
      </div>
      <main className="main-container">
        <h2 className="section-title">Popular Restaurants</h2>
        <div className="restaurant-container">
          {resList.map((restaurant) => {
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

export default Body