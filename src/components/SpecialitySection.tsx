import SpecialityCard from "./SpecialityCard";

const specialityContent = [
  {
    header: "medical practice facilities",
    subheader:
      "Our medical practice offers up to date healthcare facilities and treatment facilities. Our facilities include:",
    listItems: [
      "General Physical Examination",
      "Blood and Urine Tests",
      "Accident and Emergency Care",
      "Electrocardiogram (ECG)",
      "Health Education and Counselling",
      "Fomema Medical Counselling",
      "PERKESO",
      "Audiometry Services",
      "Pre-employment Medical Examination",
    ],
  },
  {
    header: "other facilities & services available at the clinic",
    subheader:
      "In addition to our core medical services, the clinic offers a wide range of facilities and specialized care — from advanced health screenings and diagnostic tests to preventive treatments and family support — all designed to ensure the highest standard of comprehensive healthcare for every patient.",
    listItems: [
      "AIDS / STD Screening",
      "Antenatal Postnatal check – up",
      "Blood Biochemistry and Serological Investigations",
      "Blood Group Screening",
      "Blood Pressure Examination, Investigation, Treatment And Advice",
      "E.C.G Examination, Interpretation And Advice",
      "Eye Examination including Fundoscopy and Minor Surgery",
      "Eye, Nose and Throat (E.N.T) Examination And Minor Procedures as well as Screening of Auditory Status",
      "Executive Blood Profile",
      "Foreign Workers House – maids Screening profile",
      "Family Planning Counseling, Treatment and (I.U.C.D) Loop Insertion",
      "G6PD Screening for Infants and Children",
      "Hepatitis B Screening, Immunization and Counseling",
      "Immunization • Measles, Mumps Rubella M.M.R Vaccine • Hepatitis B Vaccine • Diphtheria, Pertussis, Tetanus (D.P.T Triple Vaccine) • Oral Polio (O.P.V) Vaccine • Typhoid Vaccine (For Food Handler) • Cholera Vaccine • B.C.G Vaccine (For infants against T.B) • Anti – Tetanus Toxoid (A.T.T) • Etc",
      "PEKAB40 Health Screening",
    ],
  },
];

const SpecialitySection = () => {
  return (
    <section className="bg-[var(--background-color)] flex flex-col justify-center items-center py-16  px-6 space-y-8">
      <div className="flex justify-center items-center w-fit py-1 px-9 border-2 border-[var(--primary-color)] rounded-3xl gap-2">
        <img src="/star-primary.svg" alt="star" />
        <p className="text-[var(--primary-color)]">Why Choose Us</p>
      </div>
      <p className="text-[var(--contrast-color)] text-6xl font-bold mb-16">
        What's Our Speciality
      </p>
      <div className="flex gap-10 justify-center items-start">
        {specialityContent.map((speciality, index) => (
          <SpecialityCard
            key={index}
            header={speciality.header}
            subheader={speciality.subheader}
            listItems={speciality.listItems}
          />
        ))}
      </div>
    </section>
  );
};

export default SpecialitySection;
