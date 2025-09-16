type ServicesCardProps = {
  iconPath: string;
  serviceText: string;
};

const ServicesCard = ({ iconPath, serviceText }: ServicesCardProps) => {
  return (
    <div className="bg-white rounded-2xl py-5 px-7 shadow-[0_5px_5px_rgba(0,0,0,0.3)] space-y-4 w-md h-36 flex flex-col justify-center items-start">
      <img src={iconPath} alt="service-icon" />
      <p className="text-[var(--primary-color)] text-lg">{serviceText}</p>
    </div>
  );
};

export default ServicesCard;
