import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="bg-[#1E1E1E] text-white py-12 px-6">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-start gap-10">
        {/* Left Section */}
        <div className="space-y-6">
          {/* Logo */}
          <div className="flex flex-col items-start justify-center gap-3">
            <p className="text-white font-semibold text-3xl">Contact Us</p>
            <img
              src="/brand-logo.svg"
              alt="Poliklinik South City"
              className="h-12"
            />
          </div>

          {/* Address */}
          <div className="flex items-start gap-3">
            <img src="/map-icon.svg" alt="map" className="h-5 mt-1" />
            <p className="text-sm leading-relaxed">
              B-OG-09, PERDANA SELATAN, SEKSYEN 1, <br />
              Taman Serdang Perdana, 43300, Seri Kembangan Selangor
            </p>
          </div>

          {/* Phone */}
          <div className="flex items-center gap-3">
            <img src="/phone-icon.svg" alt="phone" className="h-5" />
            <a
              href="tel:+60389581242"
              className="text-sm hover:underline cursor-pointer"
            >
              +603-89581242
            </a>
          </div>

          {/* Email */}
          <div className="flex items-center gap-3">
            <img src="/email-icon.svg" alt="email" className="h-5" />
            <a
              href="mailto:polikliniksouthcity@gmail.com"
              className="text-sm hover:underline"
            >
              polikliniksouthcity@gmail.com
            </a>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex flex-col space-y-4 items-start">
          <h2 className="text-2xl font-bold">Health is Wealth</h2>
          <p className="text-sm">
            Open 24 hours
            <br />
            Including Public Holiday
          </p>
          <Link
            to="/appointment"
            className="px-6 py-2 rounded-full bg-white text-blue-600 font-medium hover:bg-gray-200 transition mt-5"
          >
            Book Appointment
          </Link>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
