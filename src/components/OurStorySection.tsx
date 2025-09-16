const OurStorySection = () => {
  return (
    <section className="relative bg-[var(--primary-color)] py-12 px-18 space-y-12 overflow-hidden">
      <img
        src="/story-vector.svg"
        alt="vector"
        className="absolute top-0 right-0"
      />
      <div className="flex justify-center items-center w-fit py-1 px-9 border-2 border-white rounded-3xl gap-2">
        <img src="/star.svg" alt="star" />
        <p className="text-white">Our Story</p>
      </div>
      <p className="text-white text-lg max-w-2xl">
        <span className="font-bold">Poliklinik Southcity</span> is one of the
        well established{" "}
        <span className="text-[var(--secondary-color)]">
          primary care clinic
        </span>{" "}
        at the vicinity of Seri Kembangan. This clinic surrounded by
        residential, commercial and industrial area.Here we offer a wide range
        of medical and surgical services to its surrounding communities. For all
        the services rendered, the doctor and staff of Poliklinik Southcity
        always ensure and strive for high professionalism and quality patient
        care.
      </p>
      <div className="flex gap-6">
        <p className="bg-white text-[var(--primary-color)] py-1 px-6 rounded-3xl font-bold">
          Book Appointment
        </p>
        <p className="bg-white text-[var(--primary-color)] py-1 px-6 rounded-3xl font-bold">
          Find Locations
        </p>
        <p className="bg-white text-[var(--primary-color)] py-1 px-6 rounded-3xl font-bold">
          Emergency Contact
        </p>
      </div>
    </section>
  );
};

export default OurStorySection;
