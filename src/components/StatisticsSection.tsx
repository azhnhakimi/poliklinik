const StatisticsSection = () => {
  return (
    <section className="relative py-20 bg-[url('statistic-bg.png')] bg-cover bg-center">
      <div className="bg-[#366BBB]/90 absolute inset-0 z-0"></div>
      <div className="relative flex justify-around items-center bg-white max-w-5xl mx-auto rounded-2xl z-30">
        <div className="flex flex-col py-10 justify-center items-center gap-y-3">
          <img
            src="/medal-icon.svg"
            alt="statistics-icon"
            className="w-20 h-20"
          />
          <p className="text-5xl font-bold text-black">22</p>
          <p className="text-sm text-black">Years of Experience</p>
        </div>
        <div className="flex flex-col py-10 justify-center items-center gap-y-3">
          <img
            src="/service-icon-5.svg"
            alt="statistics-icon"
            className="w-20 h-20"
          />
          <p className="text-5xl font-bold text-black">390</p>
          <p className="text-sm text-black">Medal Specialist</p>
        </div>
        <div className="flex flex-col py-10 justify-center items-center gap-y-3">
          <img
            src="/building-icon.svg"
            alt="statistics-icon"
            className="w-20 h-20"
          />
          <p className="text-5xl font-bold text-black">559</p>
          <p className="text-sm text-black">Modern Rooms</p>
        </div>
        <div className="flex flex-col py-10 justify-center items-center gap-y-3">
          <img
            src="/service-icon-2.svg"
            alt="statistics-icon"
            className="w-20 h-20"
          />
          <p className="text-5xl font-bold text-black">6930</p>
          <p className="text-sm text-black">Satisfied Patients</p>
        </div>
      </div>
    </section>
  );
};

export default StatisticsSection;
