import Hero from "../components/Hero";
import Categories from "../components/Categories";
import FoodItems from "../components/FoodItems";
import Cart from "../components/Cart";

const Home = () => {
  return (
    <div>
      <Hero />
      <Categories />
      <FoodItems />
      <Cart />
    </div>
  );
};

export default Home;
