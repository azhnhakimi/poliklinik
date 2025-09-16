import { Link } from "react-router-dom";

const MakeAppointmentSection = () => {
  return (
    <section className="bg-[var(--contrast-color)] flex flex-col justify-center items-center py-15 px-20">
      <p className="text-white text-xl">Need a Doctor for Check-Up?</p>
      <p className="text-white font-bold text-5xl mb-15">
        Just Make an Appointment & You're Done!
      </p>
      <Link
        to="/appointment"
        className="text-[var(--primary-color)] bg-[var(--background-color)] font-semibold rounded-3xl px-8 py-2"
      >
        Make an Appointment
      </Link>
    </section>
  );
};

export default MakeAppointmentSection;
