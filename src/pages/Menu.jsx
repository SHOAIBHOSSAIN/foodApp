import { useState } from "react";
import { menu_list, food_list } from "../assets/assets";
import { useCart } from "../context/CartContext";

const Menu = () => {
  const [activeCategory, setActiveCategory] = useState("All");
  const { addToCart } = useCart();

  // Filter foods based on active category
  const filteredFoods =
    activeCategory === "All"
      ? food_list
      : food_list.filter((food) => food.category === activeCategory);

  return (
    <div className="pt-20 px-4 sm:px-8 lg:px-16 max-w-7xl mx-auto">
      {/* Page Title */}
      <h2 className="text-3xl sm:text-4xl font-bold text-center mb-10 text-gray-800">
        Our Menu
      </h2>

      {/* Category Filters */}
      <div className="flex flex-wrap justify-center gap-4 mb-12">
        <button
          onClick={() => setActiveCategory("All")}
          className={`px-5 py-2 rounded-full font-medium transition ${
            activeCategory === "All"
              ? "bg-red-500 text-white shadow-md"
              : "bg-gray-100 hover:bg-gray-200 text-gray-700"
          }`}
        >
          All
        </button>
        {menu_list.map((menu, idx) => (
          <button
            key={idx}
            onClick={() => setActiveCategory(menu.menu_name)}
            className={`px-5 py-2 rounded-full font-medium transition ${
              activeCategory === menu.menu_name
                ? "bg-red-500 text-white shadow-md"
                : "bg-gray-100 hover:bg-gray-200 text-gray-700"
            }`}
          >
            {menu.menu_name}
          </button>
        ))}
      </div>

      {/* Food Grid */}
      <div className="grid gap-6 grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
        {filteredFoods.map((food) => (
          <div
            key={food._id}
            className="bg-white rounded-xl shadow-md hover:shadow-xl transition p-4 flex flex-col"
          >
            <img
              src={food.image}
              alt={food.name}
              className="rounded-lg object-cover h-48 w-full"
            />
            <h3 className="mt-4 font-semibold text-lg text-gray-800">
              {food.name}
            </h3>
            <p className="text-sm text-gray-500 mt-1 line-clamp-2">
              {food.description}
            </p>
            <div className="flex items-center justify-between mt-4">
              <span className="text-red-500 font-bold text-lg">
                ${food.price}
              </span>
              <button onClick={() => addToCart(food)} className="bg-red-500 text-white px-3 py-1 rounded-full hover:bg-red-600 transition text-sm">
                Add to Cart
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {filteredFoods.length === 0 && (
        <p className="text-center text-gray-500 mt-10">
          No items available in this category.
        </p>
      )}
    </div>
  );
};

export default Menu;
