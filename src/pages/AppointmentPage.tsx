import AppointmentForm from "../components/AppointmentForm";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const AppointmentPage = () => {
  return (
    <div className="flex flex-col bg-[var(--background-color)] min-h-screen">
      {/* <Navbar /> */}
      <main className="flex-grow flex items-center justify-center py-40 bg-[url('pattern-bg.svg')] bg-cover bg-center">
        <AppointmentForm />
      </main>
      <Footer />
    </div>
  );
};

export default AppointmentPage;
