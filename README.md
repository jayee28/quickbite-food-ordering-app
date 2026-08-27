# QuickBite – Food Ordering App

QuickBite is a responsive food-ordering web application built with React and Vite. It fetches live restaurant data from an external API and dynamically renders the interface using reusable components, props, React Hooks and conditional rendering.

## Features Implemented

- Responsive navigation header
- Dynamic restaurant listing
- Live restaurant data fetched from an API
- Reusable restaurant card component
- Restaurant search by name
- Top-rated restaurant filtering
- Login/Logout button toggle
- Shimmer UI while data is loading
- API error handling
- Restaurant images loaded through Swiggy CDN
- Restaurant name, cuisines and location
- Rating and total ratings
- Cost for two
- Delivery time and distance
- Responsive restaurant card layout
- Modular component structure
- Constants and reusable data stored separately

## Tech Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite
- Swiggy Restaurant API

## React Concepts Used

- React elements
- JSX
- Functional components
- Component composition
- Props
- Default and named exports
- Object destructuring
- Nested object destructuring
- Array rendering with `map()`
- Array filtering with `filter()`
- Unique and stable React keys
- `useState` Hook
- `useEffect` Hook
- Event handling with `onClick`
- Controlled inputs
- Conditional rendering
- State-based UI rendering
- Optional chaining
- API data fetching
- Asynchronous JavaScript
- Virtual DOM
- React reconciliation
- React Fiber fundamentals

## Component Structure

```text
AppLayout
├── Header
│   └── Login/Logout toggle
└── Body
    ├── Search
    ├── Filters
    ├── Shimmer
    └── RestaurantCard
```

## Project Structure

```text
quickbite/
├── public/
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Body.jsx
│   │   ├── RestaurantCard.jsx
│   │   └── Shimmer.jsx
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

Open the local development URL, usually:

```text
http://localhost:5173
```

## Application Data Flow

```text
Body component renders
        ↓
Restaurant state is initially empty
        ↓
Shimmer UI is displayed
        ↓
useEffect executes
        ↓
fetchData() calls the API
        ↓
Response is converted to JSON
        ↓
Restaurant data is extracted
        ↓
State is updated
        ↓
Body component re-renders
        ↓
Restaurant cards are displayed
```

## Fetching Restaurant Data

The API call runs after the component mounts:

```jsx
useEffect(() => {
  fetchData();
}, []);
```

Restaurant data is fetched asynchronously:

```jsx
const fetchData = async () => {
  try {
    const response = await fetch(API_URL);

    if (!response.ok) {
      throw new Error("Failed to fetch restaurant data");
    }

    const json = await response.json();

    const restaurants =
      json?.data?.cards?.[1]?.card?.card
        ?.gridElements?.infoWithStyle?.restaurants;

    const restaurantInfo = restaurants.map(
      (restaurant) => restaurant.info
    );

    setAllRestaurants(restaurantInfo);
    setResList(restaurantInfo);
  } catch (error) {
    console.error("Failed to fetch restaurants:", error);
  }
};
```

Optional chaining prevents errors when a nested property is missing.

## Dynamic Restaurant Rendering

The restaurant list is rendered dynamically using `map()`:

```jsx
{resList.map((restaurant) => (
  <RestaurantCard
    key={restaurant.id}
    resData={restaurant}
  />
))}
```

Each restaurant object is passed to `RestaurantCard` through the `resData` prop.

A stable restaurant ID is used as the React `key` instead of the array index.

## Props and Destructuring

`RestaurantCard` receives and destructures restaurant data:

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

  return (
    // Restaurant card UI
  );
};
```

Nested destructuring extracts delivery information from the `sla` object.

## Restaurant Filtering

Top-rated restaurants are selected using `filter()`:

```jsx
const handleTopRated = () => {
  const updatedList = allRestaurants.filter(
    ({ avgRating }) => avgRating > 4.4
  );

  setResList(updatedList);
};
```

Updating the state causes React to re-render the UI with the filtered restaurant list.

## Restaurant Search

Restaurant names are searched using a case-insensitive comparison:

```jsx
const filteredRestaurants = allRestaurants.filter(
  ({ name }) =>
    name.toLowerCase().includes(
      searchText.toLowerCase()
    )
);

setResList(filteredRestaurants);
```

The search input is connected to state:

```jsx
<input
  value={searchText}
  onChange={(event) =>
    setSearchText(event.target.value)
  }
/>
```

## Shimmer UI

The Shimmer component is displayed while restaurant data is loading:

```jsx
if (isLoading) {
  return <Shimmer />;
}
```

Once the API response arrives, state is updated and React replaces the Shimmer UI with restaurant cards.

## Login/Logout Toggle

The login button text is managed using `useState`:

```jsx
const [login, setLogin] = useState("Login");
```

The button toggles between Login and Logout:

```jsx
<button
  className="login-btn"
  onClick={() =>
    setLogin(
      login === "Login" ? "Logout" : "Login"
    )
  }
>
  {login}
</button>
```

This is currently a UI state toggle and does not perform real authentication.

## Image CDN

The reusable image CDN URL is stored in `constants.js`:

```js
export const CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/";
```

It is combined with the restaurant image ID:

```jsx
<img
  src={CDN_URL + cloudinaryImageId}
  alt={name}
/>
```

## Reconciliation and React Fiber

When state changes, React creates a new element tree and compares it with the previous tree through reconciliation.

Stable IDs help React determine which restaurant cards were added, removed or retained:

```jsx
key={restaurant.id}
```

React Fiber manages rendering internally by dividing work into units that can be scheduled and prioritized.

## Learning Progress

### Chapter 1 – Inception

- React and ReactDOM fundamentals
- Creating React elements
- Nested React elements
- Rendering using `root.render()`
- CDN fundamentals
- Library vs framework
- Git and GitHub fundamentals

### Chapter 2 – Igniting Our App

- NPM and NPX
- Dependencies and development dependencies
- `package.json` and `package-lock.json`
- JavaScript bundlers
- Hot Module Replacement
- Tree shaking
- `.gitignore`
- Development and production builds

### Chapter 3 – Laying the Foundation

- JSX
- `React.createElement()` vs JSX
- Babel and JSX transformation
- Functional components
- Component composition
- JSX attributes and expressions

### Chapter 4 – Building the Application

- Food-ordering application layout
- Header, Body and RestaurantCard components
- Props and destructuring
- Static and dynamic restaurant data
- Rendering lists using `map()`
- Stable IDs as React keys
- Virtual DOM
- Reconciliation
- React Fiber

### Chapter 5 – Let’s Get Hooked

- Organizing components into separate files
- Default and named imports/exports
- Constants and configuration files
- React Hooks fundamentals
- State management using `useState`
- Event handling
- Restaurant filtering
- State-based UI re-rendering

### Chapter 6 – Exploring the World

- Monolithic and microservice architecture
- `useEffect` Hook
- Effect dependency arrays
- API calls using `fetch()`
- Asynchronous JavaScript using `async/await`
- Converting responses using `response.json()`
- Extracting nested API data
- Optional chaining
- Conditional rendering
- Shimmer loading UI
- Search functionality
- Login/Logout state toggle
- API error handling
- CORS fundamentals

## Learning Outcomes

Through this project, I practised:

- Building reusable React components
- Passing data from parent to child using props
- Rendering arrays using `map()`
- Filtering arrays using `filter()`
- Using stable IDs instead of array indexes
- Managing UI state using `useState`
- Running side effects using `useEffect`
- Fetching and processing external API data
- Building controlled search inputs
- Handling loading and error states
- Rendering UI conditionally
- Understanding React re-rendering and reconciliation
- Organizing components, constants and mock data

## Next Steps

- Add a Show All Restaurants button
- Add cuisine-based filters
- Add multiple rating filters
- Improve API error UI
- Detect online and offline status
- Create restaurant menu pages
- Add React Router
- Build cart functionality
- Add real authentication
- Connect a FastAPI backend
- Store data in PostgreSQL

## Author

**Jayeeta Barman**

Full-Stack Developer exploring React, Generative AI, RAG and AI Agents.