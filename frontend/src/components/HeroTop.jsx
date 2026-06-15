import { assets } from "../assets/assets";

const HeroTop = () => {
  return (
    
      <div className="flex border border-gray-400  sm:flex-row items-center justify-between gap-10">

      {/* Hero Left Side */}
      <div className="w-full sm:w-1/2 flex items-center justify-center py-10 sm:py-0">
        <div className="text-[#414141] px-6 sm:px-12">

          <div className="flex items-center gap-2">
            <p className="w-8 md:w-11 h-0.5 bg-[#414141]"></p>
            <p className="font-medium text-sm md:text-base sm:text-lg">
              OUR BEST SELLERS
            </p>
          </div>

          <h1 className="prata-regular text-3xl sm:py-3 lg:text-5xl leading-relaxed">
            Latest Arrivals
          </h1>

          <div className="flex items-center gap-2 cursor-pointer group">
            <p className="font-semibold text-sm md:text-base">
              SHOP NOW
            </p>

            <p className="w-8 md:w-11 h-px bg-[#414141] transition-all duration-300 group-hover:w-16"></p>
          </div>

        </div>
      </div>

      {/* Hero Right Side */}
      <div className="w-full sm:w-1/2">
        <img
          src={assets.hero_img}
          alt="Latest fashion collection"
          className="w-full h-full object-cover"
        />
      </div>
      </div>

  );
};

export default HeroTop;