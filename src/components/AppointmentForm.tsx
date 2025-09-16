import { useState } from "react";
import TimePicker from "react-time-picker";
import "react-time-picker/dist/TimePicker.css";
import "react-clock/dist/Clock.css";

const AppointmentForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    customerType: "",
    language: "",
    age: "",
    gender: "",
    services: [] as string[],
    visitDate: "",
    visitTime: "",
    enquiries: "",
  });

  const services = [
    "General Physical Examination",
    "Blood & Urine tests",
    "Electrocardiogram",
    "Medical Counseling",
    "Blood Pressure Examination",
    "G6PD Screening",
    "Vaccine",
    "Medical Check-up",
    "Spirometry",
    "AIDS/STD Screening",
    "Antenatal Postnatal Check-up",
    "Eye Examination",
    "Hepatitis B Screening",
    "Other",
  ];

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value, type } = e.target;

    if (type === "checkbox") {
      const { checked } = e.target as HTMLInputElement;
      setFormData((prev) => ({
        ...prev,
        services: checked
          ? [...prev.services, value]
          : prev.services.filter((s) => s !== value),
      }));
    } else {
      setFormData((prev) => ({
        ...prev,
        [name]: value,
      }));
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log(formData);
    // Redirect to WhatsApp or send API request
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="max-w-2xl w-2xl mx-auto bg-white rounded-2xl shadow-md p-8 flex flex-col gap-6 border-1 border-gray-400"
    >
      {/* Logo */}
      <div className="flex justify-center">
        <img src="/brand-logo.svg" alt="Clinic Logo" className="h-12" />
      </div>

      <h2 className="text-xl font-semibold text-center">
        Schedule an Appointment
      </h2>

      {/* Name */}
      <div>
        <label className="block text-sm font-medium">
          Name <span className="text-red-500">*</span>
        </label>
        <input
          type="text"
          name="name"
          value={formData.name}
          onChange={handleChange}
          placeholder="Please enter your full name"
          className="w-full border rounded-md px-3 py-2 mt-1"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          Please share your full name
        </p>
      </div>

      {/* Phone */}
      <div>
        <label className="block text-sm font-medium">
          Phone/Whatsapp no. <span className="text-red-500">*</span>
        </label>
        <div className="flex items-center border rounded-md mt-1">
          <span className="px-2">🇲🇾 +60</span>
          <input
            type="tel"
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="flex-1 px-3 py-2 outline-none"
            required
          />
        </div>
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium">
          Email address <span className="text-red-500">*</span>
        </label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full border rounded-md px-3 py-2 mt-1 bg-white border-1 border-black"
          required
        />
        <p className="text-xs text-gray-500 mt-1">
          We send all our best offers and discounts to our customers via email
        </p>
      </div>

      {/* Customer type */}
      <div>
        <label className="block text-sm font-medium">
          Are you a <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-4 mt-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="customerType"
              value="new"
              onChange={handleChange}
              className="hidden peer"
            />
            <div className="w-3 h-3 rounded-full border-1 border-gray-400 peer-checked:border-[var(--primary-color)] bg-white peer-checked:bg-[var(--primary-color)] peer-checked:border-2 transition-all duration-200"></div>
            New customer
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="customerType"
              value="returning"
              onChange={handleChange}
              className="hidden peer"
            />
            <div className="w-3 h-3 rounded-full border-1 border-gray-400 peer-checked:border-[var(--primary-color)] bg-white peer-checked:bg-[var(--primary-color)] peer-checked:border-2 transition-all duration-200"></div>
            Returning customer
          </label>
        </div>
      </div>

      {/* Language */}
      <div>
        <label className="block text-sm font-medium">
          Preferred Language <span className="text-red-500">*</span>
        </label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {["English", "Bahasa Malaysia", "Cantonese", "Mandarin"].map(
            (lang) => (
              <label key={lang} className="flex items-center gap-2">
                <input
                  type="radio"
                  name="language"
                  value={lang}
                  onChange={handleChange}
                  className="hidden peer"
                />
                <div className="w-3 h-3 rounded-full border-1 border-gray-400 peer-checked:border-[var(--primary-color)] bg-white peer-checked:bg-[var(--primary-color)] peer-checked:border-2 transition-all duration-200"></div>
                {lang}
              </label>
            )
          )}
        </div>
      </div>

      {/* Age */}
      <div>
        <label className="block text-sm font-medium">
          Age <span className="text-red-500">*</span>
        </label>
        <input
          type="number"
          name="age"
          value={formData.age}
          onChange={handleChange}
          className="w-full border rounded-md px-3 py-2 mt-1"
          required
        />
      </div>

      {/* Gender */}
      <div>
        <label className="block text-sm font-medium">
          Gender <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-4 mt-1">
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="female"
              onChange={handleChange}
              className="hidden peer"
            />
            <div className="w-3 h-3 rounded-full border-1 border-gray-400 peer-checked:border-[var(--primary-color)] bg-white peer-checked:bg-[var(--primary-color)] peer-checked:border-2 transition-all duration-200"></div>
            Female
          </label>
          <label className="flex items-center gap-2 cursor-pointer">
            <input
              type="radio"
              name="gender"
              value="male"
              onChange={handleChange}
              className="hidden peer"
            />
            <div className="w-3 h-3 rounded-full border-1 border-gray-400 peer-checked:border-[var(--primary-color)] bg-white peer-checked:bg-[var(--primary-color)] peer-checked:border-2 transition-all duration-200"></div>
            Male
          </label>
        </div>
      </div>

      {/* Services */}
      <div>
        <label className="block text-sm font-medium">Services needed *</label>
        <div className="grid grid-cols-2 gap-2 mt-1">
          {services.map((s) => (
            <label key={s} className="flex items-center gap-2 cursor-pointer">
              <input
                type="checkbox"
                name="services"
                value={s}
                checked={formData.services.includes(s)}
                onChange={handleChange}
                className="hidden peer"
              />
              <div className="w-4 h-4 border-2 border-gray-400 rounded flex items-center justify-center transition-all duration-200 peer-checked:border-[var(--primary-color)] peer-checked:bg-[var(--primary-color)]">
                {/* Checkmark */}
                <svg
                  className="w-3 h-3 text-white peer-checked:block"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  viewBox="0 0 24 24"
                >
                  <path d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span>{s}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Visit Date/Time */}
      <div>
        <label className="block text-sm font-medium">
          When are you planning your visit?{" "}
          <span className="text-red-500">*</span>
        </label>
        <div className="flex gap-2 mt-1">
          <input
            type="date"
            name="visitDate"
            value={formData.visitDate}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />
          <input
            type="time"
            name="visitTime"
            value={formData.visitTime}
            onChange={handleChange}
            className="border rounded-md px-3 py-2"
          />

          <TimePicker
            onChange={(value) =>
              setFormData((prev) => ({
                ...prev,
                visitTime: value || "", // handle null gracefully
              }))
            }
            value={formData.visitTime}
          />
        </div>
        <p className="text-xs text-gray-500 mt-1">Open everyday 24 hours</p>
      </div>

      {/* Other enquiries */}
      <div>
        <label className="block text-sm font-medium">Other Enquiries</label>
        <textarea
          name="enquiries"
          value={formData.enquiries}
          onChange={handleChange}
          className="w-full border rounded-md px-3 py-2 mt-1"
          rows={2}
        />
      </div>

      {/* Submit */}
      <button
        type="submit"
        className="w-full bg-green-500 text-white py-3 rounded-md hover:bg-green-600 transition"
      >
        Submit on WhatsApp
      </button>
    </form>
  );
};

export default AppointmentForm;
