import { describe, expect, it } from "vitest";

import { createBookingSchema, createWhatsAppEnquiryUrl } from "@/lib/booking-validation";

const validBooking = {
  name: "Meera Sharma",
  phone: "+91 98765 43210",
  email: "",
  checkIn: "2026-12-10",
  checkOut: "2026-12-12",
  adults: "2",
  children: "1",
  accommodation: "Deluxe Double Bed Room",
  message: "A quiet room, please.",
};

describe("booking enquiry validation", () => {
  const schema = createBookingSchema("2026-12-07");

  it("rejects a phone number that is not 10–13 digits", () => {
    expect(schema.safeParse({ ...validBooking, phone: "12345" }).success).toBe(false);
  });

  it("rejects check-in dates in the past", () => {
    const result = schema.safeParse({ ...validBooking, checkIn: "2026-12-06" });

    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues.some((issue) => issue.path[0] === "checkIn")).toBe(true);
  });

  it("requires check-out to be later than check-in", () => {
    const result = schema.safeParse({ ...validBooking, checkOut: "2026-12-10" });

    expect(result.success).toBe(false);
    if (!result.success)
      expect(result.error.issues.some((issue) => issue.path[0] === "checkOut")).toBe(true);
  });

  it("encodes a complete enquiry for the supplied hotel WhatsApp number", () => {
    const parsed = schema.safeParse(validBooking);
    expect(parsed.success).toBe(true);
    if (!parsed.success) return;

    const url = new URL(createWhatsAppEnquiryUrl(parsed.data));
    expect(url.host).toBe("wa.me");
    expect(url.pathname).toBe("/919719893001");
    const enquiry = url.searchParams.get("text");
    expect(enquiry).toContain("Meera Sharma");
    expect(enquiry).toContain("+91 98765 43210");
    expect(enquiry).toContain("Deluxe Double Bed Room");
    expect(enquiry).toContain("A quiet room, please.");
  });
});
