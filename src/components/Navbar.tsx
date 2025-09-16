import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <nav className="bg-[var(--background-color)] border-b-2 border-[#01617E] fixed w-full z-40 top-0 left-0">
      <div className="max-w-7xl mx-auto flex justify-between items-center p-4">
        {/* Logo / Title */}
        <Link to="/">
          <img src="/brand-logo.svg" alt="brand-logo" />
        </Link>

        <Link
          to="/appointment"
          className="px-6 py-2 bg-[var(--primary-color)] text-white rounded-3xl hover:opacity-90 transition"
        >
          Book Now
        </Link>
      </div>
    </nav>
  );
};

export default Navbar;
