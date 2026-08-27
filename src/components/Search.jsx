import { useState } from "react";

const Search = ({
  allRestaurants,
  setResList,
}) => {
  const [searchText, setSearchText] =
    useState("");

  return (
    <div className="search-box">
      <input
        className="search-input"
        type="text"
        placeholder="Search restaurants..."
        value={searchText}
        onChange={(event) =>
          setSearchText(event.target.value)
        }
      />

      <button
        className="search-btn"
        onClick={() => {
          const filteredRest =
            allRestaurants.filter((restaurant) =>
              restaurant.name
                .toLowerCase()
                .includes(
                  searchText.trim().toLowerCase()
                )
            );

          setResList(filteredRest);
        }}
      >
        Search
      </button>
    </div>
  );
};

export default Search;