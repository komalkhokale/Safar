import { forwardRef } from "react";
import type { BookingTicket } from "@/lib/booking";

const styles = {
  page: {
    width: "595px",
    minHeight: "842px",
    backgroundColor: "#ffffff",
    color: "#0f172a",
    fontFamily: "Arial, sans-serif",
    boxSizing: "border-box" as const,
    padding: "24px",
    position: "relative" as const,
  },
  card: {
    border: "1px solid #dbe7f5",
    borderRadius: "24px",
    overflow: "hidden",
    backgroundColor: "#ffffff",
    boxShadow: "0 20px 60px rgba(15, 23, 42, 0.08)",
  },
  header: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "16px",
    padding: "22px 24px",
    background: "linear-gradient(135deg, #0b66ff 0%, #00a2ff 100%)",
    color: "#ffffff",
  },
  brandRow: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
  },
  brandBadge: {
    width: "52px",
    height: "52px",
    borderRadius: "18px",
    backgroundColor: "rgba(255,255,255,0.18)",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontWeight: 800,
    fontSize: "18px",
    letterSpacing: "0.12em",
  },
  smallLabel: {
    margin: 0,
    fontSize: "11px",
    letterSpacing: "0.18em",
    textTransform: "uppercase" as const,
    opacity: 0.8,
  },
  pnrBox: {
    margin: "18px 24px 0",
    border: "1px solid #dbeafe",
    borderRadius: "18px",
    padding: "18px 20px",
    backgroundColor: "#f8fbff",
  },
  section: {
    margin: "18px 24px 0",
    border: "1px solid #e2e8f0",
    borderRadius: "20px",
    padding: "18px 20px",
    backgroundColor: "#ffffff",
  },
  sectionTitle: {
    margin: 0,
    fontSize: "12px",
    fontWeight: 700,
    letterSpacing: "0.16em",
    textTransform: "uppercase" as const,
    color: "#64748b",
  },
  routeBox: {
    marginTop: "14px",
    border: "1px solid #dbeafe",
    borderRadius: "18px",
    padding: "16px 18px",
    background: "linear-gradient(180deg, #eff6ff 0%, #ffffff 100%)",
  },
  routeGrid: {
    display: "grid",
    gridTemplateColumns: "1fr 140px 1fr",
    alignItems: "center",
    gap: "12px",
  },
  centered: {
    textAlign: "center" as const,
  },
  right: {
    textAlign: "right" as const,
  },
  valueStrong: {
    margin: "6px 0 0",
    fontSize: "18px",
    fontWeight: 700,
    color: "#0f172a",
  },
  muted: {
    margin: "6px 0 0",
    fontSize: "12px",
    color: "#64748b",
  },
  detailRow: {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    gap: "12px",
    padding: "8px 0",
    fontSize: "13px",
    color: "#334155",
  },
  table: {
    width: "100%",
    borderCollapse: "collapse" as const,
    marginTop: "14px",
  },
  th: {
    border: "1px solid #cbd5e1",
    backgroundColor: "#f8fafc",
    padding: "10px 8px",
    textAlign: "left" as const,
    fontSize: "12px",
    color: "#475569",
  },
  td: {
    border: "1px solid #e2e8f0",
    padding: "10px 8px",
    fontSize: "12px",
    color: "#0f172a",
  },
  confirmedStamp: {
    position: "absolute" as const,
    top: "220px",
    right: "34px",
    transform: "rotate(20deg)",
    border: "3px solid rgba(22, 163, 74, 0.9)",
    color: "#15803d",
    borderRadius: "14px",
    padding: "8px 16px",
    fontSize: "18px",
    fontWeight: 800,
    letterSpacing: "0.12em",
    backgroundColor: "rgba(240, 253, 244, 0.9)",
  },
  footer: {
    margin: "18px 24px 24px",
    paddingTop: "14px",
    borderTop: "1px dashed #cbd5e1",
    textAlign: "center" as const,
    fontSize: "12px",
    lineHeight: 1.8,
    color: "#64748b",
  },
};

type TicketPDFProps = {
  ticket: BookingTicket;
};

const TicketPDF = forwardRef<HTMLDivElement, TicketPDFProps>(function TicketPDF(
  { ticket },
  ref
) {
  return (
    <div ref={ref} id="ticket-pdf-template" style={styles.page}>
      <div style={styles.card}>
        <div style={styles.header}>
          <div style={styles.brandRow}>
            <div style={styles.brandBadge}>CS</div>
            <div>
              <p style={styles.smallLabel}>CognexiaSafar</p>
              <p style={{ margin: "6px 0 0", fontSize: "24px", fontWeight: 800 }}>
                E-TICKET
              </p>
            </div>
          </div>
          <div style={styles.right}>
            <p style={styles.smallLabel}>Confirmed Train Booking</p>
            <p style={{ margin: "6px 0 0", fontSize: "18px", fontWeight: 700 }}>
              {ticket.trainNumber}
            </p>
          </div>
        </div>

        <div style={styles.pnrBox}>
          <p style={{ ...styles.smallLabel, color: "#2563eb", opacity: 1 }}>PNR</p>
          <p style={{ margin: "8px 0 0", fontSize: "30px", fontWeight: 800, letterSpacing: "0.08em" }}>
            PNR: {ticket.pnr}
          </p>
        </div>

        <div style={styles.section}>
          <p style={styles.sectionTitle}>Journey Details</p>
          <div style={styles.routeBox}>
            <div style={styles.routeGrid}>
              <div>
                <p style={styles.smallLabel}>From</p>
                <p style={styles.valueStrong}>{ticket.from}</p>
                <p style={styles.muted}>
                  {ticket.date} | {ticket.departureTime}
                </p>
              </div>
              <div style={styles.centered}>
                <p style={{ ...styles.smallLabel, color: "#2563eb", opacity: 1 }}>Duration</p>
                <p style={{ margin: "8px 0", fontSize: "14px", fontWeight: 700 }}>{ticket.duration}</p>
                <p style={{ margin: 0, fontSize: "20px", color: "#2563eb" }}>------&gt;</p>
              </div>
              <div style={styles.right}>
                <p style={styles.smallLabel}>To</p>
                <p style={styles.valueStrong}>{ticket.to}</p>
                <p style={styles.muted}>{ticket.arrivalTime}</p>
              </div>
            </div>
          </div>

          <div style={{ marginTop: "14px" }}>
            <div style={styles.detailRow}>
              <span>Train</span>
              <strong>
                {ticket.trainNumber} - {ticket.trainName}
              </strong>
            </div>
            <div style={styles.detailRow}>
              <span>Class / Quota / Platform</span>
              <strong>
                {ticket.class} / {ticket.quota} / {ticket.platform}
              </strong>
            </div>
          </div>
        </div>

        <div style={styles.confirmedStamp}>CONFIRMED</div>

        <div style={styles.section}>
          <p style={styles.sectionTitle}>Passenger Details</p>
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>No</th>
                <th style={styles.th}>Name</th>
                <th style={styles.th}>Age</th>
                <th style={styles.th}>Gender</th>
                <th style={styles.th}>Berth</th>
                <th style={styles.th}>Status</th>
              </tr>
            </thead>
            <tbody>
              {ticket.passengers.map((passenger, index) => (
                <tr key={`${ticket.pnr}-${passenger.name}-${index}`}>
                  <td style={styles.td}>{index + 1}</td>
                  <td style={styles.td}>{passenger.name}</td>
                  <td style={styles.td}>{passenger.age || "--"}</td>
                  <td style={styles.td}>{passenger.gender || "--"}</td>
                  <td style={styles.td}>{passenger.berth || "--"}</td>
                  <td style={{ ...styles.td, color: "#15803d", fontWeight: 700 }}>
                    {passenger.status}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>

        <div style={styles.section}>
          <p style={styles.sectionTitle}>Fare Summary</p>
          <div style={{ marginTop: "12px" }}>
            <div style={styles.detailRow}>
              <span>Base fare per adult</span>
              <strong>Rs {ticket.fare.baseFare}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Catering charge</span>
              <strong>Rs {ticket.fare.cateringCharge}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Tax</span>
              <strong>Rs {ticket.fare.tax}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Reservation charge</span>
              <strong>Rs {ticket.fare.reservationCharge}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Superfast charge</span>
              <strong>Rs {ticket.fare.superfastCharge}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Refund shield</span>
              <strong>Rs {ticket.fare.refundShield}</strong>
            </div>
            <div style={{ ...styles.detailRow, borderTop: "1px solid #cbd5e1", marginTop: "8px", paddingTop: "12px" }}>
              <span>Total paid</span>
              <strong style={{ color: "#15803d", fontSize: "16px" }}>
                Rs {ticket.fare.totalPayable}
              </strong>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <p style={styles.sectionTitle}>Payment Confirmation</p>
          <div style={{ marginTop: "12px" }}>
            <div style={styles.detailRow}>
              <span>Payment ID</span>
              <strong>{ticket.paymentInfo.paymentId}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Payment Method</span>
              <strong>{ticket.paymentInfo.paymentMethod}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Paid On</span>
              <strong>{new Date(ticket.paymentInfo.paidAt).toLocaleString("en-IN")}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Status</span>
              <strong style={{ color: "#15803d" }}>{ticket.paymentInfo.status}</strong>
            </div>
          </div>
        </div>

        <div style={styles.section}>
          <p style={styles.sectionTitle}>Contact</p>
          <div style={{ marginTop: "12px" }}>
            <div style={styles.detailRow}>
              <span>Ticket sent to</span>
              <strong>{ticket.contact.email}</strong>
            </div>
            <div style={styles.detailRow}>
              <span>Mobile</span>
              <strong>{ticket.contact.mobile}</strong>
            </div>
          </div>
        </div>

        <div style={styles.footer}>
          <div>This is a computer generated ticket. No signature required.</div>
          <div>Powered by CognexiaSafar | support@cognexiasafar.com</div>
        </div>
      </div>
    </div>
  );
});

export default TicketPDF;
