# QuickBite – Food Ordering App

QuickBite is a responsive food-ordering web application built with React and Vite. It fetches restaurant information from an external API and renders a dynamic interface using reusable components, React Hooks, search, filtering, Shimmer UI and client-side routing.

## Features Implemented

- Responsive navigation header
- Live restaurant listing
- Reusable restaurant card component
- Restaurant images loaded through CDN
- Restaurant name, cuisines and location
- Rating and total ratings
- Cost for two
- Delivery time and distance
- Restaurant search by name
- Top-rated restaurant filtering
- Login/Logout UI toggle
- Shimmer loading interface
- API error handling
- Nested routes
- Dynamic restaurant routes
- Restaurant-specific page using dynamic ID
- Custom routing error page
- Responsive footer
- Responsive restaurant card grid
- Modular component structure
- Constants and API URLs stored separately

## Tech Stack

- React
- JavaScript
- React Router DOM
- HTML5
- CSS3
- Vite
- External restaurant API

## React Concepts Used

- React elements
- JSX
- Functional components
- Component composition
- Props
- Object destructuring
- Nested object destructuring
- Default exports and imports
- Named exports and imports
- Array rendering with `map()`
- Array filtering with `filter()`
- Stable React keys
- `useState`
- `useEffect`
- `useParams`
- Controlled inputs
- Event handling
- Conditional rendering
- Optional chaining
- API fetching
- Asynchronous JavaScript
- Shimmer UI
- Client-side routing
- Dynamic routing
- Virtual DOM
- Reconciliation
- React Fiber fundamentals

## React Router Concepts Used

- `createBrowserRouter`
- `RouterProvider`
- `Outlet`
- `Link`
- Nested routes
- Child routes
- Dynamic route parameters
- `useParams`
- `errorElement`
- Shared application layout

## Component Structure

```text
AppLayout
├── Header
│   └── Login/Logout Toggle
├── Outlet
│   ├── Body
│   │   ├── Search
│   │   └── RestaurantCard
│   ├── About
│   ├── Contact
│   └── RestaurantMenu
└── Footer

ErrorPage
Shimmer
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

Open the application:

```text
http://localhost:5173
```

Create a production build:

```bash
npm run build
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
Restaurant cards are displayed
```

## Fetching Restaurant Data

Restaurant data is fetched after the component mounts:

```jsx
useEffect(() => {
  fetchData();
}, []);
```

The API response is processed and stored in state:

```jsx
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

- `allRestaurants` preserves the original API response.
- `resList` stores the restaurants currently displayed.

## Dynamic Restaurant Rendering

The visible restaurant list is rendered with `map()`:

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

Each restaurant object is passed to `RestaurantCard` through the `resData` prop.

A unique restaurant ID is used as the React key because it remains stable when items are searched, filtered, added, removed or reordered.

## Props and Destructuring

`RestaurantCard` receives restaurant data through props:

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

Nested destructuring extracts delivery details from the `sla` object.

## Restaurant Search

The Search component receives the original restaurant data and the state update function:

```jsx
<Search
  allRestaurants={allRestaurants}
  setResList={setResList}
/>
```

The search input is controlled through state:

```jsx
const [searchText, setSearchText] =
  useState("");
```

```jsx
<input
  value={searchText}
  onChange={(event) =>
    setSearchText(event.target.value)
  }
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

Search flow:

```text
User enters restaurant name
        ↓
searchText state updates
        ↓
Search button is clicked
        ↓
allRestaurants is filtered
        ↓
setResList() updates visible data
        ↓
Matching restaurant cards appear
```

## Top-Rated Restaurant Filter

```jsx
const updatedList = allRestaurants.filter(
  ({ avgRating }) => avgRating > 4.4
);

setResList(updatedList);
```

The original API data remains stored in `allRestaurants`, while `resList` controls the visible UI.

## Shimmer UI

The Shimmer component is displayed while restaurant data is loading:

```jsx
return resList.length === 0 ? (
  <Shimmer />
) : (
  <RestaurantContent />
);
```

The Shimmer effect was created using CSS animation without installing an external library.

## Login/Logout Toggle

The Header manages button text using `useState`:

```jsx
const [btnName, setBtnName] =
  useState("Login");
```

```jsx
<button
  className="login-btn"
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

This currently demonstrates UI state management. It does not provide real authentication.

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

The router is provided from `main.jsx`:

```jsx
createRoot(
  document.getElementById("root")
).render(
  <StrictMode>
    <RouterProvider router={appRouter} />
  </StrictMode>
);
```

## Shared Application Layout

`Header` and `Footer` remain visible across child routes. The selected page is rendered inside `Outlet`.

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

Every restaurant card links to a restaurant-specific route:

```jsx
<Link
  to={`/restaurants/${restaurant.id}`}
>
  <RestaurantCard resData={restaurant} />
</Link>
```

Example URL:

```text
/restaurants/3638
```

Route pattern:

```jsx
{
  path: "restaurants/:resId",
  element: <RestaurantMenu />,
}
```

The dynamic restaurant ID is accessed using `useParams`:

```jsx
const { resId } = useParams();
```

Dynamic routing flow:

```text
Restaurant card clicked
        ↓
/restaurants/3638
        ↓
React Router matches restaurants/:resId
        ↓
RestaurantMenu renders
        ↓
useParams() extracts resId
        ↓
Restaurant-specific content is displayed
```

## Custom Error Page

Invalid routes are handled using:

```jsx
errorElement: <ErrorPage />
```

The custom error page provides:

- Dynamic error status
- Error message
- Back to Home navigation
- Go Back button
- Responsive design

## API Limitation

The restaurant listing endpoint currently provides restaurant data successfully.

However, the external restaurant menu endpoint may return:

```text
Status: 202
Content-Type: text/html
```

instead of JSON when called directly from localhost.

For development, restaurant menu data can be loaded from local JSON:

```jsx
const response = await fetch(
  `/menu-data/${resId}.json`
);
```

A future backend will provide a stable restaurant menu API.

---

# Learning Progress

## Chapter 1 – Inception

### Theory

- Emmet
- Library vs framework
- CDN and its purpose
- Why React is called React
- `crossorigin` in script tags
- React vs ReactDOM
- Development vs production React files
- `async` and `defer`

### Practice

- Set up VS Code and browser tools
- Created a Git repository
- Built Hello World using HTML
- Manipulated the DOM using JavaScript
- Created React elements using CDN links
- Created nested React elements
- Rendered the application using `root.render()`
- Pushed code to GitHub
- Practised arrow functions

---

## Chapter 2 – Igniting Our App

### Theory

- NPM and NPX
- JavaScript bundlers
- Parcel, Webpack and Vite
- Dependencies vs development dependencies
- Hot Module Replacement
- Tree shaking
- `.gitignore`
- `package.json` vs `package-lock.json`
- Purpose of `node_modules`
- Production `dist` folder
- Browserslist
- Caret (`^`) and tilde (`~`) version ranges
- Script types in HTML

### Practice

- Initialized NPM
- Installed React and ReactDOM
- Configured the application using Vite
- Added development and build scripts
- Added `.gitignore`
- Installed project dependencies
- Created a production build

> The original chapter demonstrates Parcel, while QuickBite uses Vite as its bundler.

---

## Chapter 3 – Laying the Foundation

### Theory

- JSX
- `React.createElement()` vs JSX
- Benefits of JSX
- How JSX works behind the scenes
- Babel and JSX transformation
- React components
- Functional components
- Component composition
- JSX attributes and expressions
- JavaScript modules

### Practice

- Created nested React elements
- Converted React elements into JSX
- Built functional components
- Passed attributes into JSX elements
- Composed multiple components
- Created a Header component
- Added a logo and navigation items
- Styled the Header using CSS

---

## Chapter 4 – Talk Is Cheap, Show Me the Code

### Theory

- React without JSX
- React without ES6
- JSX comments
- React Fragments
- Virtual DOM
- Reconciliation
- React Fiber
- Props
- Config-driven UI
- Stable React keys
- Why array indexes are not preferred as keys

### Practice

- Created the QuickBite food-ordering application
- Built the main application layout
- Created Header and Body components
- Created a reusable RestaurantCard component
- Started with static restaurant data
- Made cards dynamic using props
- Used object and nested destructuring
- Rendered restaurant cards using `map()`
- Used restaurant IDs as stable React keys
- Built a responsive restaurant grid

---

## Chapter 5 – Let’s Get Hooked

### Theory

- React Hooks
- Purpose of the `useState` Hook
- Default exports and imports
- Named exports and imports
- Namespace imports
- Importance of configuration and constants files

### Practice

- Organized components into separate files
- Created a structured project folder
- Moved reusable URLs into a constants file
- Separated mock restaurant data
- Used default and named imports/exports
- Created the Search component
- Used `useState` to manage UI data
- Created the Top Rated Restaurants filter
- Updated the UI through state changes

---

## Chapter 6 – Exploring the World

### Theory

- Monolithic architecture
- Microservice architecture
- Monolith vs microservices
- Purpose of the `useEffect` Hook
- `useEffect` dependency arrays
- Optional chaining
- JavaScript expressions vs statements
- Conditional rendering
- Shimmer UI
- CORS
- Asynchronous JavaScript
- `async` and `await`
- Converting API responses using `response.json()`

### Practice

- Called an external restaurant API
- Used `useEffect` to fetch data after rendering
- Experimented with the dependency array
- Extracted nested API response data
- Used optional chaining for safer data access
- Stored API data in React state
- Rendered restaurant cards using live data
- Added API error handling
- Built a Shimmer UI without a library
- Added case-insensitive restaurant search
- Added Login/Logout toggle using state
- Added Top Rated filtering for API data

---

## Chapter 7 – Finding the Path

### Theory

- Different ways to add images to React
- Behaviour of `useState()`
- Behaviour of `useEffect` without a dependency array
- Single Page Applications
- Client-side routing
- Server-side routing
- Client-side vs server-side routing

### Practice

- Installed `react-router-dom`
- Created `appRouter` using `createBrowserRouter`
- Provided routes using `RouterProvider`
- Created a shared `AppLayout`
- Used `Outlet` for child route rendering
- Added Home, About and Contact routes
- Used `Link` for navigation without page reload
- Created a custom routing error page
- Added `errorElement`
- Created a dynamic restaurant route
- Passed restaurant IDs through dynamic URLs
- Extracted route parameters using `useParams`
- Linked RestaurantCard components to restaurant pages
- Added a shared Header and Footer layout

> The Formik login page is an optional Chapter 7 assignment and is not included in the completed feature list.

---

## Course Progress

**Completed:** Chapters 1–7

**Current focus:** Dynamic restaurant menu rendering

## Learning Outcomes

Through this project, I practised:

- Creating React applications with Vite
- Building reusable functional components
- Passing data through props
- Destructuring nested objects
- Rendering arrays using `map()`
- Filtering arrays using `filter()`
- Using stable IDs instead of indexes
- Managing UI data with `useState`
- Running side effects with `useEffect`
- Fetching external API data
- Handling asynchronous operations
- Building controlled inputs
- Searching and filtering restaurant data
- Handling loading and error states
- Building nested routes
- Creating dynamic routes
- Reading URL parameters
- Navigating without full page reloads
- Organizing components and utility files
- Understanding Virtual DOM, reconciliation and Fiber

## Next Steps

- Render complete restaurant menus
- Add menu categories
- Add menu item cards
- Add a Show All Restaurants button
- Add online/offline detection
- Build cart functionality
- Add real user authentication
- Connect a FastAPI backend
- Store restaurants, menus and orders in PostgreSQL
- Add checkout and order tracking

## Author

**Jayeeta Barman**

Full-Stack Developer exploring React, Generative AI, RAG and AI Agents.