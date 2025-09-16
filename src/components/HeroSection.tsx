import { Link } from "react-router-dom";

const HeroSection = () => {
  return (
    <section className="bg-[var(--background-color)] min-h-screen py-25 px-20 flex justify-center items-center">
      <div className="flex-1 flex justify-center items-center ">
        <img
          src="/hero-img.png"
          alt="hero-img"
          className="bg-radial from-[#01617E] from-10% via-transparent via-70% to-transparent to-100% rounded-full"
        />
      </div>
      <div className="flex flex-col justify-center items-end gap-7 flex-1">
        <p className="text-black text-7xl font-semibold text-right">
          Smarter <span className="text-[var(--primary-color)]">Care</span> for
          a <span className="text-[var(--primary-color)]">Healthier</span> You
        </p>
        <p className="text-black text-lg">
          Accessible, efficient, and compassionate healthcare under one roof.
        </p>
        <Link
          to="/appointment"
          className="text-white bg-[var(--primary-color)] px-8 py-2 rounded-3xl"
        >
          Book Now
        </Link>
      </div>
    </section>
  );
};

export default HeroSection;
