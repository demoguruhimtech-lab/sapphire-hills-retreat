import { z } from "zod";

const accommodationOptions = [
  "Deluxe Double Bed Room",
  "Executive Double Bed Room",
  "Wooden Cottage",
  "Eeja Residency Family Suite",
  "Any Available Accommodation",
] as const;

export const bookingAccommodationOptions = accommodationOptions;

function currentLocalDate() {
  const today = new Date();
  const month = String(today.getMonth() + 1).padStart(2, "0");
  const day = String(today.getDate()).padStart(2, "0");
  return `${today.getFullYear()}-${month}-${day}`;
}

export function createBookingSchema(today = currentLocalDate()) {
  return z
    .object({
      name: z
        .string()
        .trim()
        .min(2, "Please enter your full name.")
        .max(100, "Name must be 100 characters or fewer."),
      phone: z
        .string()
        .trim()
        .min(1, "Please enter your mobile number.")
        .max(22, "Please enter a valid mobile number.")
        .refine((value) => {
          const normalized = value.replace(/[\s()-]/g, "");
          return /^\+?\d{10,13}$/.test(normalized);
        }, "Enter a valid phone number with 10–13 digits."),
      email: z
        .string()
        .trim()
        .max(254, "Email address must be 254 characters or fewer.")
        .refine(
          (value) => value === "" || z.email().safeParse(value).success,
          "Enter a valid email address.",
        ),
      checkIn: z.iso.date("Choose a valid check-in date."),
      checkOut: z.iso.date("Choose a valid check-out date."),
      adults: z.coerce
        .number()
        .int("Enter a whole number.")
        .min(1, "At least one adult is required.")
        .max(20, "Please contact us for larger groups."),
      children: z.coerce
        .number()
        .int("Enter a whole number.")
        .min(0, "Use zero if no children are travelling.")
        .max(20, "Please contact us for larger groups."),
      accommodation: z.enum(accommodationOptions, {
        error: "Please choose an accommodation option.",
      }),
      message: z.string().trim().max(1000, "Your message must be 1,000 characters or fewer."),
    })
    .superRefine((booking, context) => {
      if (booking.checkIn < today) {
        context.addIssue({
          code: "custom",
          path: ["checkIn"],
          message: "Check-in cannot be in the past.",
        });
      }

      if (booking.checkOut <= booking.checkIn) {
        context.addIssue({
          code: "custom",
          path: ["checkOut"],
          message: "Check-out must be after check-in.",
        });
      }
    });
}

export type BookingDetails = z.infer<ReturnType<typeof createBookingSchema>>;

export function createWhatsAppEnquiryUrl(booking: BookingDetails) {
  const text = [
    "Hello Hotel Sapphire Inn, I would like to enquire about availability.",
    "",
    `Guest name: ${booking.name}`,
    `Mobile number: ${booking.phone}`,
    `Email: ${booking.email || "Not provided"}`,
    `Check-in: ${booking.checkIn}`,
    `Check-out: ${booking.checkOut}`,
    `Adults: ${booking.adults}`,
    `Children: ${booking.children}`,
    `Preferred accommodation: ${booking.accommodation}`,
    `Additional message: ${booking.message || "None"}`,
  ].join("\n");

  return `https://wa.me/919719893001?text=${encodeURIComponent(text)}`;
}
