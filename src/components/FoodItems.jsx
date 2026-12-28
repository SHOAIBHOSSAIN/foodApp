import { food_list, assets } from "../assets/assets";
import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

const FoodItems = () => {
  const { addToCart } = useCart();
  const navigate = useNavigate();
  return (
    <section className="py-10 px-6">
      <h2 className="text-2xl font-bold mb-6 text-center">Popular Items</h2>
      <div className="grid grid-cols-2 md:grid-cols-4 gap-6  h-auto">
        {food_list.map((item) => (
          <div
            key={item._id}
            className="bg-white shadow-md rounded-lg p-4 hover:scale-105 transition"
          >
            <img src={item.image} alt={item.name} className="h-auto mx-auto" />
            <h3 className="mt-2 text-lg font-semibold">{item.name}</h3>
            <p className="text-gray-500 text-sm">{item.description}</p>

            {/* Rating */}
            <div className="flex items-center mt-2">
              <img
                src={assets.rating_starts}
                alt="rating"
                className="h-4 mr-2"
              />
              <span className="text-sm text-gray-600">{item.rating}</span>
            </div>

            <p className="text-red-500 font-bold mt-1">${item.price}</p>
            <button onClick={() => { addToCart(item); navigate("/cart"); }} className="mt-2 w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
              Buy Now
            </button>
            <button onClick={() => addToCart(item)} className="mt-2 w-full bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600">
              Add to Cart
            </button>
          </div>
        ))}
      </div>
    </section>
  );
};

export default FoodItems;
