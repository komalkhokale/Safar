import React, { useState } from "react";
import { useRouter } from "next/navigation";

interface TravellerDetailsProps {
  defaultPhone?: string;
  onSubmit?: (data: TravellerFormData) => void;
}

export interface TravellerFormData {
  pickupLocation: string;
  fullName: string;
  gender: string;
  mobileNo: string;
  emailId: string;
}

const TravellerDetails: React.FC<TravellerDetailsProps> = ({
  defaultPhone = "+91 - 8424906696",
  onSubmit,
}) => {
  const router = useRouter(); // ✅ component च्या आत

  const [formData, setFormData] = useState<TravellerFormData>({
    pickupLocation: "",
    fullName: "",
    gender: "",
    mobileNo: defaultPhone,
    emailId: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSubmit?.(formData);
    router.push("/cabs/sucess"); 
  };

  return (
    <div className="td-card">
      <h3 className="td-title">Traveller Details</h3>

      <form onSubmit={handleSubmit} className="td-form">
        {/* Pickup Details */}
        <div className="td-section">
          <label className="td-section-label">Pickup Details</label>
          <input
            className="td-input"
            type="text"
            name="pickupLocation"
            placeholder="ENTER PICKUP LOCATION"
            value={formData.pickupLocation}
            onChange={handleChange}
          />
        </div>

        {/* Traveller Contact Details */}
        <div className="td-section">
          <label className="td-section-label">Traveller Contact Details</label>

          <div className="td-row">
            <input
              className="td-input"
              type="text"
              name="fullName"
              placeholder="FULL NAME"
              value={formData.fullName}
              onChange={handleChange}
            />
            <div className="td-select-wrapper">
              <select
                className="td-select"
                name="gender"
                value={formData.gender}
                onChange={handleChange}
              >
                <option value="" disabled>GENDER</option>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
                <option value="prefer_not">Prefer not to say</option>
              </select>
              <span className="td-select-arrow">›</span>
            </div>
          </div>

          <div className="td-row">
            <div className="td-phone-wrapper">
              <label className="td-phone-label">MOBILE NO.</label>
              <input
                className="td-input td-phone-input"
                type="tel"
                name="mobileNo"
                value={formData.mobileNo}
                onChange={handleChange}
              />
            </div>
            <input
              className="td-input"
              type="email"
              name="emailId"
              placeholder="EMAIL ID"
              value={formData.emailId}
              onChange={handleChange}
            />
          </div>
        </div>

        <button type="submit" className="td-submit-btn">
          Continue
        </button>
      </form>
    </div>
  );
};

export default TravellerDetails;