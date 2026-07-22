import header_img from "../assets/header_img.png";

const Hero = () => {
  return (
    <section className="relative h-[60vh] flex items-center justify-center bg-gray-100">
      <img
        src={header_img}
        alt="Food Banner"
        className="absolute inset-0 w-full h-full object-cover "
      />
      <div className="bg-black/50 p-6 rounded-lg text-center text-white z-10">
        <h2 className="text-4xl font-bold">Delicious Food, Anytime</h2>
        <p className="mt-2">Order your favorite meals and get fast delivery</p>
        <button className="mt-4 bg-red-500 px-6 py-2 rounded-lg hover:bg-red-600">
          Order Now
        </button>
      </div>
    </section>
  );
};

export default Hero;
