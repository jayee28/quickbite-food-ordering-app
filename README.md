# QuickBite – Food Ordering App

QuickBite is a responsive food-ordering web application built with React and Vite. It fetches restaurant data from an external API and renders reusable restaurant cards with search, filtering, loading states and dynamic routing.

## Features Implemented

- Responsive navigation header
- Live restaurant listing
- Restaurant search by name
- Top-rated restaurant filtering
- Reusable restaurant cards
- Shimmer loading interface
- Login/Logout UI toggle
- Nested routing
- Dynamic restaurant routes
- Restaurant-specific menu page
- Custom 404 error page
- Responsive footer
- Responsive card grid
- API error handling
- Constants stored separately

## Tech Stack

- React
- JavaScript
- React Router
- HTML5
- CSS3
- Vite
- Swiggy restaurant listing API

## React Concepts Used

- JSX
- Functional components
- Component composition
- Props
- Props destructuring
- Nested object destructuring
- Default and named exports
- `map()` and `filter()`
- Stable React keys
- `useState`
- `useEffect`
- `useParams`
- Controlled inputs
- Event handling
- Conditional rendering
- Optional chaining
- API fetching with `fetch()`
- Asynchronous JavaScript
- Shimmer UI
- Virtual DOM
- Reconciliation
- React Fiber fundamentals

## React Router Concepts Used

- `createBrowserRouter`
- `RouterProvider`
- Nested routes
- `Outlet`
- `Link`
- Dynamic route parameters
- `useParams`
- Route error handling
- `errorElement`

## Component Structure

```text
AppLayout
├── Header
├── Outlet
│   ├── Body
│   │   ├── Search
│   │   └── RestaurantCard
│   ├── About
│   ├── Contact
│   └── RestaurantMenu
└── Footer

ErrorPage
```

## Project Structure

```text
quickbite/
├── public/
│   └── menu-data/
│       └── 3638.json
├── src/
│   ├── components/
│   │   ├── Header.jsx
│   │   ├── Body.jsx
│   │   ├── Search.jsx
│   │   ├── RestaurantCard.jsx
│   │   ├── RestaurantMenu.jsx
│   │   ├── Shimmer.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── Footer.jsx
│   │   └── ErrorPage.jsx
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

Open:

```text
http://localhost:5173
```

## Restaurant Data Flow

```text
Body renders
      ↓
Shimmer UI appears
      ↓
useEffect executes
      ↓
Restaurant API is called
      ↓
Response is converted to JSON
      ↓
Restaurant information is extracted
      ↓
State is updated
      ↓
Body re-renders
      ↓
Restaurant cards appear
```

## Fetching Restaurant Data

```jsx
useEffect(() => {
  fetchData();
}, []);

const fetchData = async () => {
  const response = await fetch(RESTAURANT_API);
  const json = await response.json();

  const restaurants =
    json?.data?.cards?.[1]?.card?.card
      ?.gridElements?.infoWithStyle
      ?.restaurants;

  const restaurantInfo = restaurants.map(
    (restaurant) => restaurant.info
  );

  setAllRestaurants(restaurantInfo);
  setResList(restaurantInfo);
};
```

Two separate states are maintained:

```jsx
const [allRestaurants, setAllRestaurants] =
  useState([]);

const [resList, setResList] =
  useState([]);
```

- `allRestaurants` stores the original API data.
- `resList` stores the restaurants currently displayed.

## Restaurant Rendering

```jsx
{resList.map((restaurant) => (
  <Link
    className="restaurant-link"
    key={restaurant.id}
    to={`/restaurants/${restaurant.id}`}
  >
    <RestaurantCard resData={restaurant} />
  </Link>
))}
```

The restaurant ID is used as a stable React key and as a dynamic route parameter.

## Restaurant Search

The Search component receives the original restaurant data and the state update function through props:

```jsx
<Search
  allRestaurants={allRestaurants}
  setResList={setResList}
/>
```

Case-insensitive partial search:

```jsx
const filteredRestaurants =
  allRestaurants.filter(({ name }) =>
    name
      .toLowerCase()
      .includes(searchText.trim().toLowerCase())
  );

setResList(filteredRestaurants);
```

## Top-Rated Filter

```jsx
const updatedList = allRestaurants.filter(
  ({ avgRating }) => avgRating > 4.4
);

setResList(updatedList);
```

Filtering updates the state and React re-renders the visible restaurant cards.

## Shimmer UI

While restaurant data is loading, the Shimmer component is displayed:

```jsx
return resList.length === 0 ? (
  <Shimmer />
) : (
  <BodyContent />
);
```

A separate loading state can also distinguish between loading and an empty search result.

## Login/Logout Toggle

```jsx
const [btnName, setBtnName] =
  useState("Login");

<button
  onClick={() =>
    setBtnName(
      btnName === "Login"
        ? "Logout"
        : "Login"
    )
  }
>
  {btnName}
</button>
```

This currently demonstrates UI state management and does not provide real authentication.

## Routing Configuration

```jsx
export const appRouter = createBrowserRouter([
  {
    path: "/",
    element: <AppLayout />,
    errorElement: <ErrorPage />,

    children: [
      {
        index: true,
        element: <Body />,
      },
      {
        path: "about",
        element: <About />,
      },
      {
        path: "contact",
        element: <Contact />,
      },
      {
        path: "restaurants/:resId",
        element: <RestaurantMenu />,
      },
    ],
  },
]);
```

`AppLayout` provides the common layout:

```jsx
const AppLayout = () => {
  return (
    <div className="app">
      <Header />
      <Outlet />
      <Footer />
    </div>
  );
};
```

## Dynamic Restaurant Routing

Every restaurant card links to a restaurant-specific URL:

```jsx
<Link to={`/restaurants/${restaurant.id}`}>
  <RestaurantCard resData={restaurant} />
</Link>
```

Example:

```text
/restaurants/3638
```

The dynamic ID is accessed inside the menu component:

```jsx
const { resId } = useParams();
```

Dynamic routing flow:

```text
Restaurant card click
        ↓
/restaurants/3638
        ↓
React Router matches :resId
        ↓
RestaurantMenu renders
        ↓
useParams() extracts 3638
        ↓
Restaurant-specific content loads
```

## Custom Error Page

Invalid routes are handled through:

```jsx
errorElement: <ErrorPage />
```

Example invalid route:

```text
/not-found
```

The custom error page allows users to return home without reloading the application.

## API Limitation

The restaurant listing endpoint currently provides restaurant data. However, the Swiggy menu endpoint may return an empty `202 text/html` response when requested directly from localhost.

For development, menu data can be loaded from local JSON:

```jsx
const response = await fetch(
  `/menu-data/${resId}.json`
);
```

A future backend will expose a stable menu endpoint.

## Learning Progress

### Chapter 1 – Inception

- React and ReactDOM fundamentals
- React elements
- Nested elements
- CDN fundamentals
- Git and GitHub basics

### Chapter 2 – Igniting Our App

- NPM and NPX
- Dependencies
- Package files
- Bundlers
- HMR
- Tree shaking
- Gitignore
- Development and production builds

### Chapter 3 – Laying the Foundation

- JSX
- Babel
- Functional components
- Component composition
- JSX attributes and expressions

### Chapter 4 – Building the Application

- Food-ordering application structure
- Reusable components
- Props
- Destructuring
- Dynamic restaurant cards
- List rendering
- Stable React keys
- Virtual DOM
- Reconciliation
- React Fiber

### Chapter 5 – Let’s Get Hooked

- Component organization
- Default and named exports
- Constants
- React Hooks
- `useState`
- Event handling
- Restaurant filtering

### Chapter 6 – Exploring the World

- `useEffect`
- Dependency arrays
- API calls
- `async/await`
- Optional chaining
- Conditional rendering
- Shimmer UI
- Search functionality
- Login/Logout toggle
- CORS fundamentals
- Error handling

### Chapter 7 – Finding the Path

- React Router
- Nested routing
- `RouterProvider`
- `Outlet`
- `Link`
- Dynamic routing
- `useParams`
- Custom route errors
- Common Header and Footer layout

## Learning Outcomes

Through this project, I practised:

- Building reusable React components
- Managing state with Hooks
- Fetching and processing external data
- Rendering data-driven interfaces
- Searching and filtering restaurant data
- Handling loading and error states
- Creating nested and dynamic routes
- Accessing URL parameters
- Navigating without page reloads
- Maintaining stable component identity with keys
- Organizing components and utility modules

## Next Steps

- Render full restaurant menus
- Add menu categories and menu items
- Add a Show All button
- Add online/offline detection
- Build cart functionality
- Add real authentication
- Connect a FastAPI backend
- Store restaurants, menus and orders in PostgreSQL
- Add checkout and order tracking

## Author

**Jayeeta Barman**

Full-Stack Developer exploring React, Generative AI, RAG and AI Agents.