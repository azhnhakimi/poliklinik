const CoreServicesSection = () => {
  return (
    <section className="bg-[var(--background-color)] py-14 px-18">
      <div className="flex w-full justify-center items-center gap-8">
        <div className="relative flex-1 aspect-[3/2] bg-[url('/core-services-1.png')] bg-cover bg-center rounded-3xl overflow-hidden flex flex-col justify-center items-center gap-4 px-3 py-2">
          <div className="bg-black/50 absolute inset-0 z-0"></div>
          <p className="text-[var(--secondary-color)] z-10 font-bold text-3xl text-center">
            Core Services
          </p>
          <p className="text-white z-10 font-bold text-6xl text-center">
            General Practice and Medical Family Practice
          </p>
          <p className="text-white z-10 text-center text-lg">
            We provide personalized, comprehensive and continuing care to our
            patients.
          </p>
        </div>
        <div className="relative flex-1 aspect-[3/2] bg-[url('/core-services-2.png')] bg-cover bg-center rounded-3xl overflow-hidden flex flex-col justify-center items-center gap-4 px-3 py-2">
          <div className="bg-black/50 absolute inset-0 z-0"></div>
          <p className="text-center z-10 text-white text-6xl font-bold">
            The Greatest Wealth is
            <span className="text-[var(--secondary-color)]"> Health</span>
          </p>
        </div>
      </div>
    </section>
  );
};

export default CoreServicesSection;
