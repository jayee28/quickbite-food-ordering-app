
import { useState ,useEffect } from 'react'
import Shimmer from './Shimmer'
const RestaurentMenu = () => {
  const [resInfo, setResInfo] = useState(null)
  useEffect(()=>{
    fetchMenu();
},[])

const fetchMenu = async ()=>{
  const data = await fetch("https://www.swiggy.com/dapi/menu/pl?page-type=REGULAR_MENU&complete-menu=true&lat=21.1702401&lng=72.83106070000001&&restaurantId=");
  const json = await data.json();
  setResInfo(json.data);
}
if (resInfo===null) return <Shimmer/> ;

const {name, cusines, cloudinariImageId, costForTwo} = resInfo?.cards[2]?.card?.card?.title;

return (
    <div>
      <h1>{resInfo?.cards[2]?.card?.card?.title}</h1>
      <h2>Chicken kosha</h2>
      <h2>fried chicken</h2>
      <h2>4.5</h2>
    </div>
  )
}

export default RestaurentMenu
