import arjun from "@/assets/doctor-arjun.webp";
import elena from "@/assets/doctor-elena.webp";
import mei from "@/assets/doctor-mei.webp";
import tunde from "@/assets/doctor-tunde.webp";

/**
 * The clinic's online booking page. When set, every booking button opens it.
 * While it is empty, booking buttons start an email to the clinic instead.
 */
export const BOOKING_URL: string = "";

export const CONTACT = {
  phone: "0816 521 2604",
  email: "Novacare@gmail.com",
};

export function bookingEmailLink(doctor?: string) {
  const subject = doctor ? `Appointment with ${doctor}` : "Appointment request";
  const body = `Hello NovaCare,\n\nI would like to book an appointment${doctor ? ` with ${doctor}` : ""}.\n\nPreferred day and time:\nMy name:\nMy phone number:\n`;
  return `mailto:${CONTACT.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}

export const NAV_LINKS = [
  { label: "Services", hash: "services" },
  { label: "Doctors", hash: "doctors" },
  { label: "About", hash: "about" },
  { label: "Contact", hash: "contact" },
];

export const STATS = [
  { value: "50k+", label: "Patients" },
  { value: "120+", label: "Doctors" },
  { value: "4.9", label: "Rating" },
  { value: "24/7", label: "Support" },
];

export const DOCTORS = [
  { name: "Dr. Tunde Bakare", specialty: "Cardiology", photo: tunde },
  { name: "Dr. Elena Marsh", specialty: "Pediatrics", photo: elena },
  { name: "Dr. Arjun Mehta", specialty: "Mental Health", photo: arjun },
  { name: "Dr. Mei Tanaka", specialty: "Dentistry", photo: mei },
];

export const STEPS = [
  { title: "Book", text: "Choose a doctor and a time that fits your day." },
  { title: "Consult", text: "Meet in person or by video, with time to ask everything." },
  { title: "Get Care Plan", text: "Leave with clear next steps, written in plain words." },
];

export const TESTIMONIALS = [
  {
    quote: "I never felt rushed. My doctor explained everything twice, and smiled both times.",
    name: "Grace M.",
    detail: "Cardiology patient",
  },
  {
    quote: "We had a video visit from the sofa with a feverish toddler. It was such a relief.",
    name: "Daniel O.",
    detail: "Father of two",
  },
  {
    quote: "My care plan fits on one page. For the first time, I know exactly what to do next.",
    name: "Priya S.",
    detail: "General checkup patient",
  },
];
