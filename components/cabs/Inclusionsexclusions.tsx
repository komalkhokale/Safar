import React from "react";

interface Inclusion {
  text: string;
}

interface InclusionsExclusionsProps {
  inclusions?: Inclusion[];
  onViewPolicy?: () => void;
}

const defaultInclusions: Inclusion[] = [
  { text: "Toll Charges, Night charges, State Tax & Driver Allowance included" },
  { text: "4 Hrs included. ₹180.0 per hr will be charged beyond that" },
  { text: "40 Kms included. ₹25.0/km will be charged beyond that" },
  { text: "Free cancellation till 1 hour before departure" },
];

const InclusionsExclusions: React.FC<InclusionsExclusionsProps> = ({
  inclusions = defaultInclusions,
  onViewPolicy,
}) => {
  return (
    <div className="ie-card">
      <div className="ie-header">
        <h3 className="ie-title">Inclusions/Exclusions</h3>
        <button className="ie-policy-link" onClick={onViewPolicy}>
          View Policy
        </button>
      </div>

      <ul className="ie-list">
        {inclusions.map((item, index) => (
          <li key={index} className="ie-list-item">
            <span className="ie-check-icon">✅</span>
            <span className="ie-item-text">{item.text}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default InclusionsExclusions;