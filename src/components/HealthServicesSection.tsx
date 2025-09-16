import ServicesCard from "./ServicesCard";

const services = [
  {
    iconPath: "/service-icon-1.svg",
    serviceText: "Treatment of minor ailments and problems",
  },
  {
    iconPath: "/service-icon-2.svg",
    serviceText: "Family planning and contraceptive management",
  },
  {
    iconPath: "/service-icon-3.svg",
    serviceText: "Immunization",
  },
  {
    iconPath: "/service-icon-4.svg",
    serviceText: "Maintenance of health of the whole family as a unit",
  },
  {
    iconPath: "/service-icon-5.svg",
    serviceText: "Treatment of long term disease among family members",
  },
];

const HealthServicesSection = () => {
  return (
    <section className="bg-[var(--background-color)] py-14 flex flex-col justify-around items-center space-y-14">
      <div className="flex justify-center items-center w-fit py-1 px-9 border-2 border-[var(--primary-color)] rounded-3xl gap-2">
        <img src="/star-primary.svg" alt="star" />
        <p className="text-[var(--primary-color)]">Our Story</p>
      </div>

      <p className="text-[var(--contrast-color)] text-6xl font-bold">
        Health Services
      </p>

      <div className="flex flex-wrap px-8 w-full justify-center items-center gap-x-5 gap-y-8">
        {services.map((service, index) => (
          <ServicesCard
            key={index}
            iconPath={service.iconPath}
            serviceText={service.serviceText}
          />
        ))}
      </div>
    </section>
  );
};

export default HealthServicesSection;
