# QuickBite – Food Ordering App

QuickBite is a responsive food-ordering web application built with React. It displays restaurant information dynamically through reusable components and structured restaurant data.

## Features

- Responsive navigation header
- Restaurant listing section
- Reusable restaurant card component
- Restaurant images loaded through Swiggy CDN
- Restaurant name, cuisines and location
- Rating and total ratings
- Cost for two
- Delivery time and distance
- Dynamic rendering using `map()`
- Responsive card layout

## Tech Stack

- React
- JavaScript
- HTML5
- CSS3
- Vite

## React Concepts Used

- Functional components
- Props
- Object destructuring
- Nested object destructuring
- Array rendering with `map()`
- Unique React `key`
- Reusable UI components
- Conditional values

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
    map()
      ↓
RestaurantCard
      ↓
Restaurant information displayed in the UI
```

## Project Structure

```text
quickbite/
├── public/
├── src/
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

Go inside the project directory:

```bash
cd quickbite
```

Install the dependencies:

```bash
npm install
```

Run the development server:

```bash
npm run dev
```

Open the local URL displayed in the terminal, usually:

```text
http://localhost:5173
```

## Restaurant Rendering

Restaurant information is stored as an array of objects and rendered dynamically:

```jsx
{restaurantList.map((restaurant) => (
  <RestaurantCard
    key={restaurant.id}
    resData={restaurant}
  />
))}
```

Each restaurant object is passed to `RestaurantCard` through the `resData` prop.

## Image CDN

Restaurant images use the following Swiggy CDN base URL:

```js
const CDN_URL =
  "https://media-assets.swiggy.com/swiggy/image/upload/";
```

The complete image URL is generated using:

```jsx
<img
  src={CDN_URL + cloudinaryImageId}
  alt={name}
/>
```

## Planned Features

- Search restaurants
- Filter by rating
- Online/offline restaurant data
- Shimmer loading interface
- Restaurant menu page
- Add-to-cart functionality
- Login and authentication
- Routing with React Router
- Responsive mobile navigation
- Backend API integration

## Author

**Jayeeta Barman**

Full-Stack Developer exploring React, Generative AI, RAG and AI Agents.