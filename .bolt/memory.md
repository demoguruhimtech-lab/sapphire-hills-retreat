# Project memory

## Product intent & audience

- Single-page marketing site (vite-react, one route, no additional pages) for Hotel Sapphire Inn, a hillside hotel in Bhimtal, Uttarakhand (near Kainchi Dham).
- Audience: prospective guests booking stays; must convert via WhatsApp enquiry, phone calls, and Google Maps directions.
- Content includes full sections: About, Rooms (4 categories with indicative prices + disclaimers), Cottages, Balcony/Valley views, Dining, Amenities, Destinations, Reviews (4.5★ / 767 reviews), Gallery + lightbox, Booking enquiry, Check-in/out timings, FAQ accordion, Contact + embedded Google Map, footer.
- Booking form validates name/phone/dates and generates a pre-filled WhatsApp message to +91 97198 93001; call option alongside.

## Brand personality & voice

- Premium Himalayan hilltop resort feel; warm, elegant, trustworthy hospitality tone.
- Deep forest-green palette with ivory accents; elegant typography.
- No invented facts: no opening hours, live prices, or availability claims; changing details route to direct contact.

## Visual design & UX direction

- Sticky transparent navbar over hero → ivory on scroll; active-section highlighting; animated mobile hamburger menu; smooth scrolling.
- Cinematic full-screen hero slideshow (4 local photos), arrows/dots, rating badge, entrance animations.
- Scroll-reveal fade/slide-up via CSS + Intersection Observer; hover zoom on room images; subtle parallax mountain section; accordion transitions; respects `prefers-reduced-motion`.
- Floating call + WhatsApp buttons on mobile; full-width booking buttons; responsive map iframe (rounded, lazy-loaded, proper mobile height); no horizontal overflow.
- Lucide icons; accessible buttons/forms; semantic HTML5.

## Decisions, constraints & rationale

- All 8 supplied local photographs used as normal PNG/JPG/WEBP files, imported directly into React components. Strictly forbidden: JSON-based image files, Base64 conversion, stock photography placeholders.
- Page business logic and structure lived in the route file; the custom stylesheet was the missing piece and was appended to existing `styles.css` (project uses bun, not npm — npm has trouble with the dependency tree).
- Structured data (Hotel/LocalBusiness) uses verified details only: name, address, phones, category, coordinates from supplied map; rating/reviews used only where source-appropriate.
- SEO: title "Hotel Sapphire Inn Bhimtal | Valley View Hotel Near Kainchi Dham" with matching meta description.
- Tests (5) and build verified passing.

## Open questions & assumptions

- Visual/interactive testing (hero slideshow, lightbox, menus) done only via build/tests/lint — manual preview verification still recommended.
- Indicative room prices are ranges with "rates vary" disclaimers; assume no real-time availability integration is needed.
- Footer copyright fixed at © 2026.