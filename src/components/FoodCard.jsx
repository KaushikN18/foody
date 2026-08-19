import { FiHeart, FiClock } from "react-icons/fi";
import { FiTruck } from "react-icons/fi";

function FoodCard({ image, favorite = false }) {
  return (
    <div className="group overflow-hidden rounded-[15px] bg-white shadow-[0_5px_20px_rgba(0,0,0,0.06)] transition duration-300 hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(0,0,0,0.10)]">

      {/* Food Image */}
      <div className="relative h-[145px] w-full overflow-hidden">

        <img
          src={image}
          alt="McSpicy Special"
          className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
        />

        {/* Heart */}
        <button
          type="button"
          className="absolute right-2.5 top-2.5 flex h-[28px] w-[28px] items-center justify-center rounded-[8px] bg-white/90 text-[#ff474b] shadow-sm"
        >
          <FiHeart
            size={15}
            fill={favorite ? "#ff474b" : "none"}
          />
        </button>

      </div>

      {/* Content */}
      <div className="px-3 pb-3 pt-2.5">

        {/* Name + Rating */}
        <div className="flex items-center justify-between gap-2">

          <h3 className="text-[12px] font-bold text-[#211b2b]">
            McSpicy Special
          </h3>

          <div className="flex items-center gap-1">
            <span className="text-[11px] text-[#ff474b]">
              ★
            </span>

            <span className="text-[10px] font-semibold text-[#211b2b]">
              5.0
            </span>
          </div>

        </div>

        {/* Delivery Info */}
        <div className="mt-2 flex items-center gap-3 text-[9px] text-[#77727a]">

          <div className="flex items-center gap-1">
            <FiTruck
              size={11}
              className="text-[#ff474b]"
            />
            <span>Free Delivery</span>
          </div>

          <div className="flex items-center gap-1">
            <FiClock
              size={11}
              className="text-[#ff474b]"
            />
            <span>25–30 min</span>
          </div>

        </div>

        {/* Order Button */}
        <button
          type="button"
          className="mt-3 h-[35px] w-full rounded-[10px] bg-[#ff474b] text-[10px] font-medium text-white transition hover:bg-[#ed3d42]"
        >
          Order Now
        </button>

      </div>
    </div>
  );
}

export default FoodCard;