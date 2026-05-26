import React from "react";

interface CancellationPolicyProps {
  freeUntilDate: string;
  freeUntilTime: string;
  note?: string;
  onViewPolicy?: () => void;
}

const CancellationPolicy: React.FC<CancellationPolicyProps> = ({
  freeUntilDate,
  freeUntilTime,
  note = "1 hour before pick up time",
  onViewPolicy,
}) => {
  return (
    <div className="cp-card">
      <h3 className="cp-title">Cancellation Policy</h3>

      <div className="cp-policy-box">
        <p className="cp-policy-text">
          Free cancellation until{" "}
          <strong className="cp-highlight">{freeUntilTime}</strong>{" "}
          <span className="cp-muted">{note}</span>
        </p>
        <div className="cp-divider" />
        <button className="cp-view-link" onClick={onViewPolicy}>
          View Cancellation Policy
          <span className="cp-arrow">›</span>
        </button>
      </div>
    </div>
  );
};

export default CancellationPolicy;