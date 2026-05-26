"use client";

import {
  useState,
  CSSProperties,
  ChangeEvent,
  forwardRef,
  useImperativeHandle,
} from "react";

// ─── Types ────────────────────────────────────────────────────────────────────

type TravellerGender = "" | "male" | "female";

interface Traveller {
  id: string;
  firstName: string;
  lastName: string;
  gender: TravellerGender;
  countryCode: string;
  mobile: string;
  email: string;
  showFF: boolean;
  ffAirline: string;
  ffNumber: string;
}

interface BookingDetails {
  countryCode: string;
  mobile: string;
  email: string;
}

interface CountryCodeOption {
  label: string;
  value: string;
}

type TravellerRequiredField = "firstName" | "lastName" | "gender";

type TravellerValidationErrors = Partial<Record<TravellerRequiredField, string>>;

export type TravellerDetailsFormHandle = {
  validate: () => boolean;
  getPayload: () => TravellerDetailsPayload;
};

export type TravellerDetailsPayload = {
  travellerDetails: Record<string, unknown>[];
  contactDetails: Record<string, unknown>;
};

// ─── Constants ────────────────────────────────────────────────────────────────

const COUNTRY_CODES: CountryCodeOption[] = [
  { label: "India (91)", value: "91" },
  { label: "USA (1)", value: "1" },
  { label: "UK (44)", value: "44" },
  { label: "UAE (971)", value: "971" },
  { label: "Singapore (65)", value: "65" },
];

const FF_AIRLINES: string[] = [
  "IndiGo",
  "Air India",
  "Vistara",
  "SpiceJet",
  "GoAir",
  "Emirates",
  "Lufthansa",
];

// ─── Helpers ──────────────────────────────────────────────────────────────────

const generateId = (): string => Math.random().toString(36).substr(2, 9);

const defaultTraveller = (): Traveller => ({
  id: generateId(),
  firstName: "",
  lastName: "",
  gender: "",
  countryCode: "",
  mobile: "",
  email: "",
  showFF: false,
  ffAirline: "",
  ffNumber: "",
});

// ─── Styles ───────────────────────────────────────────────────────────────────

const styles: Record<string, CSSProperties> = {
  wrapper: {
    fontFamily: "'DM Sans', sans-serif",
    maxWidth: 700,
    margin: "0",
    padding: "24px 16px",
    color: "#1a1a2e",
    background: "#f5f6fa",
    minHeight: "100vh",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 600,
    color: "#1a1a2e",
    display: "flex",
    alignItems: "center",
    gap: 8,
  },
  countBadge: {
    fontSize: 12,
    color: "#6b7280",
    background: "#e5e7eb",
    borderRadius: 20,
    padding: "3px 10px",
    fontWeight: 500,
  },
  infoBanner: {
    background: "#fffbeb",
    border: "1px solid #fde68a",
    borderRadius: 10,
    padding: "10px 14px",
    fontSize: 12,
    color: "#92400e",
    marginBottom: 16,
    lineHeight: 1.6,
  },
  card: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: "18px 20px",
    marginBottom: 12,
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  cardHeader: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    marginBottom: 16,
  },
  cardLabelRow: {
    display: "flex",
    alignItems: "center",
    gap: 10,
  },
  adultLabel: {
    fontSize: 13,
    fontWeight: 600,
    color: "#1a1a2e",
    textTransform: "uppercase",
    letterSpacing: "0.05em",
  },
  badge: {
    fontSize: 11,
    background: "#eff6ff",
    color: "#1d4ed8",
    borderRadius: 20,
    padding: "2px 9px",
    fontWeight: 500,
  },
  removeBtn: {
    background: "none",
    border: "1px solid #e5e7eb",
    borderRadius: 8,
    padding: "4px 12px",
    fontSize: 12,
    color: "#6b7280",
    cursor: "pointer",
    display: "flex",
    alignItems: "center",
    gap: 4,
  },
  rowNameGender: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 140px",
    gap: 10,
    marginBottom: 10,
    alignItems: "end",
  },
  row2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: 10,
    marginBottom: 10,
  },
  row3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: 10,
    marginBottom: 10,
  },
  fieldLabel: {
    display: "block",
    fontSize: 11,
    color: "#6b7280",
    marginBottom: 4,
    fontWeight: 500,
    textTransform: "uppercase",
    letterSpacing: "0.04em",
  },
  input: {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    fontSize: 13,
    color: "#1a1a2e",
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
  },
  select: {
    width: "100%",
    padding: "9px 12px",
    border: "1px solid #d1d5db",
    borderRadius: 8,
    fontSize: 13,
    color: "#1a1a2e",
    background: "#fff",
    outline: "none",
    boxSizing: "border-box",
    cursor: "pointer",
  },
  genderGroup: {
    display: "flex",
    borderRadius: 8,
    overflow: "hidden",
    border: "1px solid #d1d5db",
  },
  genderBtnActive: {
    flex: 1,
    padding: "9px 0",
    border: "none",
    background: "#1d4ed8",
    color: "#fff",
    fontSize: 12,
    fontWeight: 600,
    cursor: "pointer",
    letterSpacing: "0.05em",
  },
  genderBtnInactive: {
    flex: 1,
    padding: "9px 0",
    border: "none",
    background: "#f9fafb",
    color: "#6b7280",
    fontSize: 12,
    fontWeight: 500,
    cursor: "pointer",
    letterSpacing: "0.05em",
  },
  ffToggle: {
    display: "flex",
    alignItems: "center",
    gap: 6,
    fontSize: 12,
    color: "#1d4ed8",
    cursor: "pointer",
    marginTop: 10,
    marginBottom: 4,
    userSelect: "none",
    fontWeight: 500,
  },
  ffHint: {
    color: "#6b7280",
    fontSize: 11,
    fontWeight: 400,
  },
  addBtn: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    color: "#1d4ed8",
    fontSize: 13,
    fontWeight: 600,
    cursor: "pointer",
    background: "none",
    border: "1.5px dashed #bfdbfe",
    borderRadius: 10,
    padding: "10px 18px",
    width: "100%",
    justifyContent: "center",
    marginTop: 4,
    marginBottom: 4,
    letterSpacing: "0.02em",
  },
  saveRow: {
    display: "flex",
    alignItems: "flex-start",
    gap: 10,
    padding: "12px 0 4px",
    fontSize: 12,
    color: "#6b7280",
    lineHeight: 1.5,
  },
  bookingSection: {
    background: "#ffffff",
    border: "1px solid #e5e7eb",
    borderRadius: 14,
    padding: "18px 20px",
    marginTop: 16,
    boxShadow: "0 1px 4px rgba(0,0,0,0.05)",
  },
  bookingTitle: {
    fontSize: 14,
    fontWeight: 600,
    marginBottom: 12,
    color: "#1a1a2e",
  },
  gstRow: {
    display: "flex",
    alignItems: "center",
    gap: 8,
    marginTop: 12,
    fontSize: 13,
    color: "#6b7280",
  },
  checkbox: {
    width: 15,
    height: 15,
    accentColor: "#1d4ed8",
    cursor: "pointer",
    flexShrink: 0,
  },
  errorText: {
    color: "#dc2626",
    fontSize: 11,
    marginTop: 4,
    lineHeight: 1.35,
  },
};

const getTravellerValidationErrors = (
  traveller: Traveller
): TravellerValidationErrors => {
  const errors: TravellerValidationErrors = {};

  if (!traveller.firstName.trim()) {
    errors.firstName = "First & Middle Name is required.";
  }

  if (!traveller.lastName.trim()) {
    errors.lastName = "Last Name is required.";
  }

  if (!traveller.gender) {
    errors.gender = "Please select a gender.";
  }

  return errors;
};

// ─── Focus/Blur Handlers ──────────────────────────────────────────────────────

const handleFocus = (
  e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
): void => {
  e.target.style.borderColor = "#1d4ed8";
  e.target.style.boxShadow = "0 0 0 3px rgba(29,78,216,0.1)";
};

const handleBlur = (
  e: React.FocusEvent<HTMLInputElement | HTMLSelectElement>
): void => {
  e.target.style.borderColor = "#d1d5db";
  e.target.style.boxShadow = "none";
};

// ─── TravellerCard Component ──────────────────────────────────────────────────

interface TravellerCardProps {
  traveller: Traveller;
  index: number;
  total: number;
  errors?: TravellerValidationErrors;
  onUpdate: (
    id: string,
    field: keyof Traveller,
    value: string | boolean
  ) => void;
  onRemove: (id: string) => void;
}

function TravellerCard({
  traveller,
  index,
  total,
  errors = {},
  onUpdate,
  onRemove,
}: TravellerCardProps) {
  const update = (field: keyof Traveller, value: string | boolean): void =>
    onUpdate(traveller.id, field, value);

  return (
    <div style={styles.card}>
      {/* Card Header */}
      <div style={styles.cardHeader}>
        <div style={styles.cardLabelRow}>
          <input type="checkbox" defaultChecked style={styles.checkbox} />
          <span style={styles.adultLabel}>Adult {index + 1}</span>
          <span style={styles.badge}>
            {index + 1}/{total} added
          </span>
        </div>

        {total > 1 && (
          <button
            style={styles.removeBtn}
            onClick={() => onRemove(traveller.id)}
            onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.currentTarget.style.background = "#fef2f2";
              e.currentTarget.style.color = "#dc2626";
              e.currentTarget.style.borderColor = "#fca5a5";
            }}
            onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) => {
              e.currentTarget.style.background = "none";
              e.currentTarget.style.color = "#6b7280";
              e.currentTarget.style.borderColor = "#e5e7eb";
            }}
          >
            ✕ Remove
          </button>
        )}
      </div>

      {/* Name + Gender Row */}
      <div style={styles.rowNameGender}>
        <div>
          <label style={styles.fieldLabel}>First & Middle Name</label>
          <input
            type="text"
            placeholder="First & Middle Name"
            value={traveller.firstName}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              update("firstName", e.target.value)
            }
            style={{
              ...styles.input,
              borderColor: errors.firstName ? "#dc2626" : "#d1d5db",
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          {errors.firstName && (
            <div style={styles.errorText}>{errors.firstName}</div>
          )}
        </div>
        <div>
          <label style={styles.fieldLabel}>Last Name</label>
          <input
            type="text"
            placeholder="Last Name"
            value={traveller.lastName}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              update("lastName", e.target.value)
            }
            style={{
              ...styles.input,
              borderColor: errors.lastName ? "#dc2626" : "#d1d5db",
            }}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
          {errors.lastName && (
            <div style={styles.errorText}>{errors.lastName}</div>
          )}
        </div>
        <div>
          <label style={styles.fieldLabel}>Gender</label>
          <div
            style={{
              ...styles.genderGroup,
              borderColor: errors.gender ? "#dc2626" : "#d1d5db",
            }}
          >
            <button
              type="button"
              style={
                traveller.gender === "male"
                  ? styles.genderBtnActive
                  : styles.genderBtnInactive
              }
              onClick={() => update("gender", "male")}
            >
              MALE
            </button>
            <button
              type="button"
              style={
                traveller.gender === "female"
                  ? styles.genderBtnActive
                  : styles.genderBtnInactive
              }
              onClick={() => update("gender", "female")}
            >
              FEMALE
            </button>
          </div>
          {errors.gender && <div style={styles.errorText}>{errors.gender}</div>}
        </div>
      </div>

      {/* Contact Info Row */}
      <div style={styles.row3}>
        <div>
          <label style={styles.fieldLabel}>Country Code</label>
          <select
            value={traveller.countryCode}
            onChange={(e: ChangeEvent<HTMLSelectElement>) =>
              update("countryCode", e.target.value)
            }
            style={styles.select}
            onFocus={handleFocus}
            onBlur={handleBlur}
          >
            <option value="">Country Code (Optional)</option>
            {COUNTRY_CODES.map((c) => (
              <option key={c.value} value={c.value}>
                {c.label}
              </option>
            ))}
          </select>
        </div>
        <div>
          <label style={styles.fieldLabel}>Mobile No</label>
          <input
            type="tel"
            placeholder="Mobile No (Optional)"
            value={traveller.mobile}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              update("mobile", e.target.value)
            }
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
        <div>
          <label style={styles.fieldLabel}>Email</label>
          <input
            type="email"
            placeholder="Email (Optional)"
            value={traveller.email}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              update("email", e.target.value)
            }
            style={styles.input}
            onFocus={handleFocus}
            onBlur={handleBlur}
          />
        </div>
      </div>

      {/* Frequent Flyer Toggle */}
      <div
        style={styles.ffToggle}
        onClick={() => update("showFF", !traveller.showFF)}
      >
        <span>✈</span>
        Frequent Flyer Number
        <span style={styles.ffHint}>
          &nbsp;(Avail extra benefits &amp; earn points)
        </span>
        <span
          style={{
            marginLeft: "auto",
            display: "inline-block",
            transform: traveller.showFF ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 0.2s",
          }}
        >
          ▾
        </span>
      </div>

      {/* Frequent Flyer Fields */}
      {traveller.showFF && (
        <div style={styles.row2}>
          <div>
            <label style={styles.fieldLabel}>Frequent Flyer Airline</label>
            <select
              value={traveller.ffAirline}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                update("ffAirline", e.target.value)
              }
              style={styles.select}
              onFocus={handleFocus}
              onBlur={handleBlur}
            >
              <option value="">Frequent Flyer Airline</option>
              {FF_AIRLINES.map((airline) => (
                <option key={airline} value={airline}>
                  {airline}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={styles.fieldLabel}>Frequent Flyer No</label>
            <input
              type="text"
              placeholder="Frequent Flyer No"
              value={traveller.ffNumber}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                update("ffNumber", e.target.value)
              }
              style={styles.input}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Main Page Component ──────────────────────────────────────────────────────

const TravellerDetailsForm = forwardRef<TravellerDetailsFormHandle>(
  function TravellerDetailsForm(_props, ref) {
  const [travellers, setTravellers] = useState<Traveller[]>([
    defaultTraveller(),
  ]);
  const [saveTravellers, setSaveTravellers] = useState<boolean>(false);
  const [hasGST, setHasGST] = useState<boolean>(false);
  const [showValidationErrors, setShowValidationErrors] =
    useState<boolean>(false);
  const [booking, setBooking] = useState<BookingDetails>({
    countryCode: "91",
    mobile: "1234567890",
    email: "",
  });

  const validationErrorsById = travellers.reduce<
    Record<string, TravellerValidationErrors>
  >((errorsById, traveller) => {
    errorsById[traveller.id] = getTravellerValidationErrors(traveller);
    return errorsById;
  }, {});

  const hasValidationErrors = travellers.some(
    (traveller) =>
      Object.keys(validationErrorsById[traveller.id] ?? {}).length > 0
  );

  useImperativeHandle(
    ref,
    () => ({
      validate: () => {
        setShowValidationErrors(true);
        return !hasValidationErrors;
      },
      getPayload: () => ({
        travellerDetails: travellers.map((traveller) => ({
          firstName: traveller.firstName.trim(),
          lastName: traveller.lastName.trim(),
          gender: traveller.gender,
          countryCode: traveller.countryCode,
          mobile: traveller.mobile.trim(),
          email: traveller.email.trim(),
          ...(traveller.showFF
            ? {
                frequentFlyer: {
                  airline: traveller.ffAirline,
                  number: traveller.ffNumber.trim(),
                },
              }
            : {}),
        })),
        contactDetails: {
          countryCode: booking.countryCode,
          mobile: booking.mobile.trim(),
          email: booking.email.trim(),
          saveTravellers,
          hasGST,
        },
      }),
    }),
    [booking, hasGST, hasValidationErrors, saveTravellers, travellers]
  );

  const addTraveller = (): void => {
    setTravellers((prev) => [...prev, defaultTraveller()]);
  };

  const removeTraveller = (id: string): void => {
    setTravellers((prev) => prev.filter((t) => t.id !== id));
  };

  const updateTraveller = (
    id: string,
    field: keyof Traveller,
    value: string | boolean
  ): void => {
    setTravellers((prev) =>
      prev.map((t) => (t.id === id ? { ...t, [field]: value } : t))
    );
  };

  const updateBooking = (field: keyof BookingDetails, value: string): void => {
    setBooking((prev) => ({ ...prev, [field]: value }));
  };

  return (
    <div style={styles.wrapper}>
      {/* Header */}
      <div style={styles.header}>
        <div style={styles.sectionTitle}>
          <span>👤</span>
          Traveller Details
        </div>
        <span style={styles.countBadge}>
          ADULT (12 yrs+) — {travellers.length} traveller
          {travellers.length > 1 ? "s" : ""}
        </span>
      </div>

      {/* Info Banner */}
      <div style={styles.infoBanner}>
        <strong>Important:</strong> Enter name as mentioned on your passport or
        Government approved IDs.
        <br />
        Please ensure that the Frequent Flyer No entered here is against the
        same passenger name otherwise the points will not be updated by the
        airline.
      </div>

      {/* Traveller Cards */}
      {travellers.map((t, i) => (
        <TravellerCard
          key={t.id}
          traveller={t}
          index={i}
          total={travellers.length}
          errors={showValidationErrors ? validationErrorsById[t.id] : undefined}
          onUpdate={updateTraveller}
          onRemove={removeTraveller}
        />
      ))}

      {/* Add New Adult */}
      <button
        type="button"
        style={styles.addBtn}
        onClick={addTraveller}
        onMouseEnter={(e: React.MouseEvent<HTMLButtonElement>) =>
          (e.currentTarget.style.background = "#eff6ff")
        }
        onMouseLeave={(e: React.MouseEvent<HTMLButtonElement>) =>
          (e.currentTarget.style.background = "none")
        }
      >
        + ADD NEW ADULT
      </button>

      {/* Save Travellers Checkbox */}
      <div style={styles.saveRow}>
        <input
          type="checkbox"
          id="save-list"
          checked={saveTravellers}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setSaveTravellers(e.target.checked)
          }
          style={styles.checkbox}
        />
        <label htmlFor="save-list">
          Add these travellers to My Traveller List. You won&apos;t have to fill
          traveller info on your next visit.
        </label>
      </div>

      {/* Booking Details Section */}
      <div style={styles.bookingSection}>
        <div style={styles.bookingTitle}>Booking details will be sent to</div>

        <div style={styles.row3}>
          <div>
            <label style={styles.fieldLabel}>Country Code</label>
            <select
              value={booking.countryCode}
              onChange={(e: ChangeEvent<HTMLSelectElement>) =>
                updateBooking("countryCode", e.target.value)
              }
              style={styles.select}
              onFocus={handleFocus}
              onBlur={handleBlur}
            >
              {COUNTRY_CODES.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label style={styles.fieldLabel}>Mobile No</label>
            <input
              type="tel"
              value={booking.mobile}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateBooking("mobile", e.target.value)
              }
              style={styles.input}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
          <div>
            <label style={styles.fieldLabel}>Email</label>
            <input
              type="email"
              placeholder="Email"
              value={booking.email}
              onChange={(e: ChangeEvent<HTMLInputElement>) =>
                updateBooking("email", e.target.value)
              }
              style={styles.input}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
        </div>

        {/* GST */}
        <div style={styles.gstRow}>
          <input
            type="checkbox"
            id="gst"
            checked={hasGST}
            onChange={(e: ChangeEvent<HTMLInputElement>) =>
              setHasGST(e.target.checked)
            }
            style={styles.checkbox}
          />
          <label htmlFor="gst">
            I have a GST number{" "}
            <span style={{ color: "#9ca3af" }}>(Optional)</span>
          </label>
        </div>

        {hasGST && (
          <div style={{ marginTop: 10 }}>
            <label style={styles.fieldLabel}>GST Number</label>
            <input
              type="text"
              placeholder="Enter GST Number"
              style={{ ...styles.input, maxWidth: 280 }}
              onFocus={handleFocus}
              onBlur={handleBlur}
            />
          </div>
        )}
      </div>
    </div>
  );
  }
);

export default TravellerDetailsForm;
