const WorkingProcess = () => {
  return (
    <section className="bg-[#F0FCFF] py-12 px-20 flex">
      <div className="flex flex-col gap-5 w-xs">
        <div className="flex justify-center items-center w-fit py-1 px-9 border-2 border-[var(--primary-color)] rounded-3xl gap-2">
          <img src="/star-primary.svg" alt="star" />
          <p className="text-[var(--primary-color)]">Working Process</p>
        </div>
        <p className="text-[var(--contrast-color)] text-5xl font-bold">
          How it helps you stay
          <span className="text-[var(--primary-color)]"> Healthy</span>
        </p>
      </div>
      <div className="flex-1 flex items-center justify-around">
        <div className="flex flex-col justify-end items-center gap-5">
          <img
            src="/statistic-bg.png"
            alt="process-img"
            className="rounded-full w-50 h-50"
          />
          <p className="text-[var(--contrast-color)] font-semibold">
            Comfortable Care
          </p>
        </div>
        <div className="flex flex-col justify-end items-center gap-5">
          <img
            src="/statistic-bg.png"
            alt="process-img"
            className="rounded-full w-50 h-50"
          />
          <p className="text-[var(--contrast-color)] font-semibold">
            Comfortable Care
          </p>
        </div>
        <div className="flex flex-col justify-end items-center gap-5">
          <img
            src="/statistic-bg.png"
            alt="process-img"
            className="rounded-full w-50 h-50"
          />
          <p className="text-[var(--contrast-color)] font-semibold">
            Comfortable Care
          </p>
        </div>
        <div className="flex flex-col justify-end items-center gap-5">
          <img
            src="/statistic-bg.png"
            alt="process-img"
            className="rounded-full w-50 h-50"
          />
          <p className="text-[var(--contrast-color)] font-semibold">
            Comfortable Care
          </p>
        </div>
      </div>
    </section>
  );
};

export default WorkingProcess;
