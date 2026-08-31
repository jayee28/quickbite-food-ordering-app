
import Shimmer from './Shimmer'
import { useParams } from 'react-router-dom'
import useRestaruentMenu from '../../utills/useRestaurentMenu'

const RestaurentMenu = () => {
  const {resId} = useParams()
  const resInfo = useRestaruentMenu(resId)
if (resInfo===null) return <Shimmer/> ;

const title = resInfo?.cards[2]?.card?.card?.title;

return (
    <div>
      <h1>{title}</h1>
      <h2>Chicken kosha</h2>
      <h2>fried chicken</h2>
      <h2>4.5</h2>
    </div>
  )
}

export default RestaurentMenu
