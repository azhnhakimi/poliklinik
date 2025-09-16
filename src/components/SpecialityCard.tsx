import { useState } from "react";

type SpecialityCardProps = {
  header: string;
  subheader: string;
  listItems: string[];
};

const SpecialityCard = ({
  header,
  subheader,
  listItems,
}: SpecialityCardProps) => {
  const [expanded, setExpanded] = useState(false);

  return (
    <div className="flex flex-col space-y-6 justify-start items-center flex-1 max-w-2xl">
      {/* Header */}
      <p className="text-[var(--primary-color)] text-2xl font-semibold uppercase text-center">
        {header}
      </p>

      {/* Card Content */}
      <div
        className={`bg-[url('pattern-bg.svg')] bg-cover bg-center border-2 border-[var(--primary-color)] rounded-2xl pt-6 pb-35 px-8 relative transition-all duration-300 flex flex-col relative`}
        style={{
          maxHeight: expanded ? "1000px" : "450px", // preview height when collapsed
          overflow: "hidden",
        }}
      >
        <div className="absolute bg-white/80 inset-0"></div>
        <div className="z-30 pt-8">
          <p className="text-lg">{subheader}</p>
          <ul className="pt-8 list-image-[url('/checkmark.svg')] pl-14 space-y-2">
            {listItems.map((item, index) => (
              <li key={index} className="text-lg">
                {item}
              </li>
            ))}
          </ul>
          {/* Fade gradient when collapsed */}
          {!expanded && (
            <div className="absolute bottom-0 left-0 right-0 h-28 bg-gradient-to-t from-white from-80% to-transparent pointer-events-none"></div>
          )}
          {/* Button now inside card */}
          <div className="mt-6 flex justify-center z-10 absolute bottom-10 left-10">
            <button
              onClick={() => setExpanded(!expanded)}
              className="px-6 py-2 rounded-3xl bg-[var(--primary-color)] text-white font-medium hover:opacity-90 transition"
            >
              {expanded ? "Read Less" : "Read More"}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default SpecialityCard;
