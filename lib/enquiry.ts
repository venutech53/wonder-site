// Private hire enquiry: shared by the form (client) and /api/enquiries (server).
import { host } from "./content";

export type Enquiry = {
  name: string;
  company: string;
  email: string;
  phone: string;
  eventType: string;
  date: string;
  altDate: string;
  startTime: string;
  endTime: string;
  guests: string;
  ticketPrice: string;
  spaces: string[];
  catering: string;
  notes: string;
};

export const emptyEnquiry: Enquiry = {
  name: "",
  company: "",
  email: "",
  phone: "",
  eventType: "",
  date: "",
  altDate: "",
  startTime: "",
  endTime: "",
  guests: "",
  ticketPrice: "",
  spaces: [],
  catering: "",
  notes: "",
};

// Event times every half hour, 7:00 AM to 11:00 PM (events can run outside co-working hours).
export const eventTimes = Array.from({ length: 33 }, (_, i) => {
  const minutes = 7 * 60 + i * 30;
  const h = Math.floor(minutes / 60);
  const m = minutes % 60;
  return `${((h + 11) % 12) + 1}:${String(m).padStart(2, "0")} ${h < 12 ? "AM" : "PM"}`;
});

export type EnquiryErrors = Partial<Record<keyof Enquiry, string>>;

const isISODate = (s: string) => /^\d{4}-\d{2}-\d{2}$/.test(s);

export function validateEnquiry(e: Enquiry): EnquiryErrors {
  const errors: EnquiryErrors = {};
  const { form } = host;
  if (e.name.trim().length < 2 || e.name.length > 100) errors.name = "Please enter your name.";
  if (e.company.length > 120) errors.company = "Please shorten this.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(e.email.trim()) || e.email.length > 254) errors.email = "Please enter a valid email address.";
  const digits = e.phone.replace(/\D/g, "");
  if (!/^\+?[\d\s()-]+$/.test(e.phone.trim()) || digits.length < 7 || digits.length > 15) errors.phone = "Please enter a valid phone or WhatsApp number.";
  if (!form.eventTypes.includes(e.eventType)) errors.eventType = "Choose the type of event.";
  if (!isISODate(e.date)) errors.date = "Choose a preferred date.";
  if (e.altDate && !isISODate(e.altDate)) errors.altDate = "Choose a valid date.";
  if (!eventTimes.includes(e.startTime)) errors.startTime = "Choose a start time.";
  if (!eventTimes.includes(e.endTime)) errors.endTime = "Choose an end time.";
  else if (eventTimes.includes(e.startTime) && eventTimes.indexOf(e.endTime) <= eventTimes.indexOf(e.startTime))
    errors.endTime = "End time must be after the start time.";
  const guests = Number(e.guests);
  if (!Number.isInteger(guests) || guests < 1 || guests > 500) errors.guests = "Enter the number of guests.";
  if (e.ticketPrice.length > 40) errors.ticketPrice = "Please shorten this.";
  if (!Array.isArray(e.spaces) || e.spaces.length === 0 || e.spaces.some((s) => !form.spaceOptions.includes(s)))
    errors.spaces = "Tick at least one space.";
  if (!form.cateringOptions.includes(e.catering)) errors.catering = "Let us know about coffee and snacks.";
  if (e.notes.length > 3000) errors.notes = "Please keep this under 3,000 characters.";
  return errors;
}

// Readable date for the email and confirmation, e.g. "Sat, 9 Jan 2027".
export const formatEnquiryDate = (iso: string) =>
  new Date(`${iso}T00:00:00Z`).toLocaleDateString("en-GB", {
    weekday: "short",
    day: "numeric",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
