import { expect, it } from "vitest";

import { bookingEmailLink } from "@/lib/site";

it("sends booking requests to the clinic's inbox and names the chosen doctor", () => {
  const link = new URL(bookingEmailLink("Dr. Mei Tanaka"));
  expect(link.pathname).toBe("Novacare@gmail.com");
  expect(link.searchParams.get("subject")).toBe("Appointment with Dr. Mei Tanaka");
});
