# Hotel Sapphire Inn — single-page website

Build the supplied hotel brief as one polished, responsive homepage at `/`, using the eight supplied hotel photographs as regular local image files imported directly into the page.

## What the visitor will get
- A premium forest-green and warm-ivory hotel site, with a photo-led rotating opening, sticky navigation, and every section linked from the same page.
- Hotel overview, room categories and clearly qualified indicative price ranges, balcony views, cottages, dining, facilities, area highlights, location, guest rating, photo gallery with keyboard-friendly lightbox, booking enquiry, timings, FAQs, map, and contact footer.
- A validated, client-side booking enquiry that opens a URL-encoded WhatsApp message; the page will not suggest availability or a booking is confirmed.

## Technical approach
- Keep `/` as the only content route and put the business page in `src/routes/index.tsx`.
- Keep supplied photos as ordinary image files in `src/assets/`; import them directly in React. Do not add image-data JSON or external stock imagery.
- Define the forest, ivory, gold, typography, and interaction system in `src/styles.css`; use the project's installed Lucide, React, and Zod packages.
- Add page-specific SEO metadata and Hotel/LocalBusiness structured data with only the supplied business facts.
- Add a small regression test for date and phone validation; run the applicable project tests and verify the booking, gallery, navigation, map, and mobile layout in the preview.
