export interface DefaultStayDates {
  today: string;
  tomorrow: string;
}

function formatInputDate(date: Date) {
  return date.toISOString().split("T")[0] ?? "";
}

export function getDefaultStayDates(): DefaultStayDates {
  const today = new Date();
  const tomorrow = new Date(today);
  tomorrow.setDate(today.getDate() + 1);

  return {
    today: formatInputDate(today),
    tomorrow: formatInputDate(tomorrow),
  };
}

export function getNextStayDate(fromDate: string) {
  const date = new Date(fromDate);
  date.setDate(date.getDate() + 1);
  return formatInputDate(date);
}

export function formatStayDate(date: string, options?: Intl.DateTimeFormatOptions) {
  if (!date) {
    return "Add date";
  }

  return new Date(date).toLocaleDateString("en-GB", options);
}

export function getStayNights(checkIn: string, checkOut: string) {
  if (!checkIn || !checkOut) {
    return 1;
  }

  const difference = new Date(checkOut).getTime() - new Date(checkIn).getTime();
  return Math.max(1, Math.round(difference / 86400000));
}
