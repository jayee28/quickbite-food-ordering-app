# QuickBite – Food Ordering App

QuickBite is a responsive food-ordering web application built with React and Vite. It displays restaurant information dynamically using reusable components, structured restaurant data, props, and React Hooks.

## Features

- Responsive navigation header
- Dynamic restaurant listing
- Reusable restaurant card component
- Restaurant images loaded through Swiggy CDN
- Restaurant name, cuisines, location, rating and total ratings
- Cost for two, delivery time and distance
- Top-rated restaurant filtering
- Show all restaurants functionality
- Responsive card layout
- Modular component structure

## Tech Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite

## React Concepts Used

- Functional components
- Component composition
- Props
- Default and named exports
- Object destructuring
- Nested object destructuring
- Array rendering with `map()`
- Array filtering with `filter()`
- Unique and stable React `key`
- React `useState` Hook
- Event handling with `onClick`
- Conditional values
- State-based UI rendering
- Reconciliation and React Fiber fundamentals

## Component Structure

```text
AppLayout
├── Header
└── Body
    └── RestaurantCard
```

## Data Flow

```text
restaurantList
      ↓
useState()
      ↓
resList
      ↓
map()
      ↓
RestaurantCard
      ↓
Restaurant data displayed in the UI
```

When the user clicks the filter button:

```text
Button click
      ↓
filter()
      ↓
New restaurant array
      ↓
setResList()
      ↓
State update
      ↓
Component re-render
      ↓
Filtered restaurants displayed
```

## Project Structure

```text
quickbite/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Body.jsx
│   │   └── RestaurantCard.jsx
│   ├── utils/
│   │   ├── constants.js
│   │   └── restlist.jsx
│   ├── App.jsx
│   ├── App.css
│   ├── index.css
│   └── main.jsx
├── .gitignore
├── index.html
├── package.json
└── README.md
```

## Installation

Clone the repository:

```bash
git clone <repository-url>
```

Move into the project directory:

```bash
cd quickbite
```

Install dependencies:

```bash
npm install
```

Start the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Dynamic Restaurant Rendering

Restaurant information is stored as an array of objects. The `map()` method creates a reusable `RestaurantCard` for every restaurant:

```jsx
{resList.map((restaurant) => (
  <RestaurantCard
    key={restaurant.id}
    resData={restaurant}
  />
))}
```

Each restaurant object is passed to `RestaurantCard` through the `resData` prop.

The unique restaurant ID is used as the React `key` because it remains stable even when restaurants are filtered, reordered, added or removed.

## Props and Destructuring

The `RestaurantCard` receives restaurant information through props:

```jsx
const RestaurantCard = ({ resData }) => {
  const {
    name,
    cloudinaryImageId,
    locality,
    costForTwo,
    cuisines,
    avgRating,
    totalRatingsString,
    sla: {
      slaString,
      lastMileTravelString,
    },
  } = resData;

  // Component UI
};
```

Nested destructuring is used to extract delivery information from the `sla` object.

## Restaurant Filtering with `useState`

The initial restaurant list is stored in component state:

```jsx
const [resList, setResList] = useState(restaurantList);
```

Top-rated restaurants are selected with `filter()`:

```jsx
const handleTopRated = () => {
  const updatedList = restaurantList.filter(
    ({ avgRating }) => avgRating >= 4.4
  );

  setResList(updatedList);
};
```

The event handler is connected to the button:

```jsx
<button
  className="filter-btn"
  onClick={handleTopRated}
>
  Top Rated Restaurants
</button>
```

Calling `setResList()` updates the state. React then re-renders the component and displays the filtered restaurant cards.

## Image CDN

The reusable Swiggy image CDN URL is stored separately inside `constants.js`:

```js
export const CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/";
```

It is imported into `RestaurantCard.jsx`:

```jsx
import { CDN_URL } from "../utils/constants";
```

The complete restaurant image URL is generated using:

```jsx
<img
  src={CDN_URL + cloudinaryImageId}
  alt={name}
/>
```

## Reconciliation and React Fiber

When the restaurant state changes, React creates a new element tree and compares it with the previous tree through reconciliation.

Stable restaurant IDs help React identify which cards were retained, removed or added:

```jsx
key={restaurant.id}
```

React Fiber manages this rendering work internally by dividing it into units that can be scheduled and prioritized efficiently.

## Planned Features

- Search restaurants by name
- Filter by cuisine
- Multiple rating filters
- Reset or show-all button
- Online API integration
- Loading and shimmer UI
- Error handling
- Restaurant menu page
- Add-to-cart functionality
- Login and authentication
- Routing with React Router
- Responsive mobile navigation
- Backend API integration

## Learning Outcomes

Through this project, I practised:

- Breaking a React application into reusable components
- Passing data from parent to child using props
- Rendering an array of objects with `map()`
- Using stable IDs instead of array indexes as keys
- Extracting object data through destructuring
- Managing UI data with the `useState` Hook
- Filtering restaurant data based on user interaction
- Understanding React re-rendering and reconciliation
- Keeping constants and mock data in separate modules

## Author

**Jayeeta Barman**

Full-Stack Developer exploring React, Generative AI, RAG and AI Agents.