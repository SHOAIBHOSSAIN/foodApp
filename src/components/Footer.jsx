import { assets } from "../assets/assets";

const Footer = () => {
  return (
    <footer className="bg-gray-800 text-white py-6 mt-10">
      <div className="container mx-auto flex flex-col md:flex-row justify-between items-center gap-4 px-6">
        {/* Logo */}
        <div className="flex items-center gap-2">
          <img src={assets.logo} alt="Logo" className="h-8" />
          <span className="font-bold"></span>
        </div>

        {/* App download */}
        <div className=" p-6 bg-red-500 rounded-2xl">
          <div className="flex gap-4">
            <img
              src={assets.app_store}
              alt="App Store"
              className="h-10 cursor-pointer "
            />
            <img
              src={assets.play_store}
              alt="Play Store"
              className="h-10 cursor-pointer "
            />
          </div>
        </div>

        {/* Socials */}
        <div className="flex gap-4 ">
          <img
            src={assets.facebook_icon}
            alt="Facebook"
            className="h-6 cursor-pointer hover:bg-red-500 rounded-full"
          />
          <img
            src={assets.twitter_icon}
            alt="Twitter"
            className="h-6 cursor-pointer  hover:bg-red-500 rounded-full"
          />
          <img
            src={assets.linkedin_icon}
            alt="LinkedIn"
            className="h-6 cursor-pointer  hover:bg-red-500 rounded-full"
          />
        </div>
      </div>
      <p className="text-center mt-5 text-gray-400">
        © 2025 Foodie. All rights reserved.
      </p>
    </footer>
  );
};

export default Footer;
