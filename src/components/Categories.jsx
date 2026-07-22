import { menu_list } from "../assets/assets";

const Categories = ({ activeCategory, onSelectCategory }) => {
  return (
    <section className="py-12 px-4 sm:px-6 lg:px-16 bg-gray-50 ">
      <div className="text-3xl sm:text-4xl font-bold mb-12 sm:mb-14 text-center text-gray-800">
        Explore Categories
      </div>

      <div className="grid gap-6 grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-4 mt-12 h-auto">
        {menu_list.map((cat, i) => (
          <div
            key={i}
            onClick={() => onSelectCategory(cat.menu_name)}
            className={`
        flex flex-col items-center justify-center bg-white rounded-xl p-10 cursor-pointer 
        shadow-lg hover:shadow-2xl transform transition-all duration-300
        hover:scale-105 gap-4 hover:ring-2 hover:ring-red-500 h-auto"
      `}
          >
            <div className="w-full h-auto mb-3 flex items-center justify-center">
              <img
                src={cat.menu_image}
                alt={cat.menu_name}
                className="object-contain w-full aspect-[4/3]"
              />
            </div>
            <h3 className="text-sm sm:text-base font-semibold text-gray-700 text-center">
              {cat.menu_name}
            </h3>
          </div>
        ))}
      </div>
    </section>
  );
};

export default Categories;
