const mockMenuData = {
  restaurantInfo: {
    id: "3638",
    name: "Arsalan",
    cuisines: ["Biryani", "Mughlai", "North Indian"],
    avgRating: 4.4,
    costForTwoMessage: "₹500 for two",
  },

  categories: [
    {
      title: "Recommended",
      items: [
        {
          id: "item-101",
          name: "Chicken Biryani",
          description: "Aromatic rice served with chicken and potato.",
          price: 32000,
          isVeg: false,
        },
        {
          id: "item-102",
          name: "Mutton Biryani",
          description: "Kolkata-style biryani with tender mutton.",
          price: 42000,
          isVeg: false,
        },
      ],
    },
    {
      title: "Main Course",
      items: [
        {
          id: "item-201",
          name: "Chicken Kosha",
          description: "Chicken cooked in a rich Bengali gravy.",
          price: 28000,
          isVeg: false,
        },
        {
          id: "item-202",
          name: "Paneer Butter Masala",
          description: "Paneer cooked in creamy tomato gravy.",
          price: 25000,
          isVeg: true,
        },
      ],
    },
  ],
};

export default mockMenuData;