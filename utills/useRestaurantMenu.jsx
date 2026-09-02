import { useEffect, useState } from "react";
import { MENU_API } from "./constants";
import mockMenuData from "./mockdata";

const useRestaurantMenu = (resId) => {
  const [resInfo, setResInfo] = useState(null);

  useEffect(() => {
    const fetchMenu = async () => {
      try {
        const response = await fetch(MENU_API + resId);

        const contentType =
          response.headers.get("content-type") || "";

        if (
          !response.ok ||
          !contentType.includes("application/json")
        ) {
          throw new Error("Swiggy menu API is unavailable");
        }

        const json = await response.json();
        setResInfo(json.data);
      } catch (error) {
        console.warn(
          "Using mock menu data:",
          error.message
        );

        setResInfo(mockMenuData);
      }
    };

    fetchMenu();
  }, [resId]);

  return resInfo;
};

export default useRestaurantMenu;