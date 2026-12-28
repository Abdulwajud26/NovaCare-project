import { Link } from "@tanstack/react-router";

import { Button, type ButtonProps } from "@/components/ui/button";
import { BOOKING_URL, bookingEmailLink } from "@/lib/site";

/**
 * Opens the clinic's booking page. Without one, it starts an email to the clinic and
 * also scrolls to the contact details, for visitors whose device has no email app.
 */
export function BookButton({
  children = "Book Appointment",
  variant = "cta",
  size = "pill",
  className,
  doctor,
  onNavigate,
}: Pick<ButtonProps, "children" | "variant" | "size" | "className"> & {
  doctor?: string;
  onNavigate?: () => void;
}) {
  const label = doctor ? `Book with ${doctor}` : undefined;
  return (
    <Button asChild variant={variant} size={size} className={className}>
      {BOOKING_URL ? (
        <a
          href={BOOKING_URL}
          target="_blank"
          rel="noopener"
          aria-label={label}
          onClick={onNavigate}
        >
          {children}
        </a>
      ) : (
        <Link
          to="/"
          hash="contact"
          aria-label={label}
          onClick={() => {
            onNavigate?.();
            window.location.href = bookingEmailLink(doctor);
          }}
        >
          {children}
        </Link>
      )}
    </Button>
  );
}
