# Sapphire Hills Retreat

PREMIUM SINGLE-PAGE WEBSITE DEVELOPMENT PROMPT
HOTEL SAPPHIRE INN — BHIMTAL, KAINCHI DHAM, UTTARAKHAND

Build an exceptionally beautiful, premium, modern, fully responsive SINGLE-PAGE HOTEL WEBSITE for:

Hotel Sapphire Inn, Bhimtal, Kainchi Dham

The property is a 3-star hilltop hotel situated in Mehragaon Hills, Bhagtpura, Bhimtal, Uttarakhand.

The website should look and feel like a luxury Himalayan boutique resort website, with breathtaking valley photography, elegant accommodation showcases, wooden cottage experiences, beautiful restaurant presentation, refined typography, smooth animations, and a functional booking enquiry experience.

The final design must feel luxurious, peaceful, welcoming, authentic, and professionally crafted.

This must be ONE complete homepage containing all sections. Do not create multiple pages or routes.

1. CRITICAL IMAGE REQUIREMENTS — NO JSON IMAGES

THIS IS THE MOST IMPORTANT REQUIREMENT. NEVER USE JSON FOR IMAGE HANDLING.

I strictly want all images to remain in normal image formats.

Absolutely prohibited:

Never create images.json.
Never create image.json.
Never create gallery.json.
Never store image paths or image URLs in JSON.
Never convert images into JSON.
Never convert photographs into Base64.
Never create JSON image arrays.
Never create JSON image mapping systems.
Never use external image APIs.
Never use random Unsplash or Pexels photographs.
Never use random external image URLs.
Required image workflow
First inspect the entire existing src/assets/ directory.
Identify every original supplied hotel photograph.
Separate suitable photographs for exterior, rooms, balconies, cottages, restaurant, garden, and mountain views.
Keep the original photographs in their existing formats.
If conversion is necessary, convert only into normal .png image files.
Import every selected photograph directly into React components using actual filenames.
Display the imported image variables directly in JSX.

Example:

jsx
import hotelExterior from "./assets/hotel-exterior.png";
import valleyView from "./assets/valley-view.jpg";
import deluxeRoom from "./assets/deluxe-room.webp";
import woodenCottage from "./assets/wooden-cottage.png";
import restaurant from "./assets/restaurant.jpg";
import balconyView from "./assets/balcony-view.jpg";

<img src={hotelExterior} alt="Hotel Sapphire Inn exterior" />
<img src={valleyView} alt="Panoramic Kumaon valley view" />
<img src={deluxeRoom} alt="Deluxe guest room" />
<img src={woodenCottage} alt="Wooden cottage accommodation" />


These filenames are examples only. Use actual filenames from the project.

If no suitable photograph exists for a section, create an elegant CSS-based design instead of inserting random internet photographs.

FINAL IMAGE RULE: ORIGINAL LOCAL PHOTOGRAPHS + NORMAL PNG/JPG/WEBP FILES + DIRECT REACT IMPORTS ONLY.

ZERO JSON IMAGE METHODS THROUGHOUT THE ENTIRE PROJECT.

2. BUSINESS INFORMATION

Use the following supplied business information throughout the website.

Business Name: Hotel Sapphire Inn

Category: 3-Star Hilltop Hotel

Rating: 4.5 / 5

Google Reviews: 767

Location: Mehragaon Hills, Bhagtpura, Bhimtal, Uttarakhand.

Complete Address

Hotel Sapphire Inn, Mehragaon Hills, Bhagtpura, Bhimtal, District Nainital, Uttarakhand 263136, India.

Primary Contact

+91 97198 93001

Telephone link:

tel:+919719893001

Additional Contact Numbers
+91 81919 00102
+91 98104 44169
+91 95577 17341

These are alternate listed contact numbers. Display the primary number prominently and provide alternate numbers in the contact section.

Google Maps Directions

https://www.google.com/maps/search/?api=1&query=Hotel+Sapphire+Inn+Bhimtal+Kainchi+Dham

Exact Google Maps Embed URL

Use the following supplied iframe URL:

https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.16855058704!2d79.54007031078525!3d29.365353650323787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a098120818e46b%3A0xf4658194798a81ca!2sHotel%20Sapphire%20Inn%2C%20Bhimtal%2C%20Kainchi%20dham!5e0!3m2!1sen!2sin!4v1796622344065!5m2!1sen!2sin

Hotel Description

Hotel Sapphire Inn is a 3-star hilltop property located in Mehragaon Hills, Bhagtpura, Bhimtal.

The hotel offers panoramic valley surroundings, private balconies, comfortable rooms, wooden cottage accommodation, and convenient road access between Bhimtal Lake and Kainchi Dham.

The property is designed for travellers seeking a peaceful Himalayan escape with scenic views, comfortable accommodation, and warm hospitality.

3. PREMIUM VISUAL DESIGN DIRECTION

Create a sophisticated Himalayan luxury hotel aesthetic.

The visual identity should combine luxury, nature, warmth, and modern hospitality.

Color Palette
Deep Forest Green: #173D32
Midnight Pine: #102B25
Warm Ivory: #F8F6F0
Champagne Beige: #E9DDC9
Natural Sand: #D5C0A0
Muted Gold: #B99A65
Warm Brown: #79624B
White: #FFFFFF
Typography

Use:

Headings: Cormorant Garamond or Playfair Display.
Body: Inter or Manrope.
Navigation and buttons: Modern sans-serif.
Visual Style
Premium resort-inspired layout.
Large cinematic mountain photographs.
Elegant image overlays.
Beautiful editorial typography.
Spacious section layouts.
Soft shadows.
Refined borders.
Luxury accommodation cards.
Rounded image frames.
Elegant gold accents.
Sophisticated hover interactions.

Avoid generic hotel templates, clutter, excessive gradients, and overly flashy animations.

4. COMPLETE SINGLE-PAGE WEBSITE STRUCTURE

Create one complete homepage with all the following sections.

All navigation links must scroll to the relevant sections on this same homepage.

SECTION A — CINEMATIC LUXURY HERO

Create a breathtaking full-screen hero section.

Use the best original supplied photographs of the hotel, balconies, mountain scenery, cottages, and valley views.

Requirements:

Full-screen background image.
Elegant dark overlay.
Premium large typography.
Automatic 3–4 slide image carousel if sufficient local images exist.
Smooth fade transitions.
Manual navigation arrows.
Slider pagination dots.
Beautiful entrance animations.
Responsive background positioning.
Mobile-specific image cropping.
Hero Content

Small heading:

WELCOME TO HOTEL SAPPHIRE INN

Main heading:

"Discover a Beautiful Escape Above the Kumaon Valleys"

Supporting description:

"Experience peaceful hillside living at Hotel Sapphire Inn, Bhimtal. Enjoy panoramic valley views, private balconies, charming wooden cottages, and warm hospitality in the heart of Uttarakhand."

Show rating:

⭐ 4.5 / 5 | 767 Google Reviews

Small location text:

MEHRAGAON HILLS · BHIMTAL · UTTARAKHAND

Hero CTA Buttons
Explore the Hotel
Discover Our Rooms
Book Your Stay
Get Directions

Add a premium scroll-down indicator.

The hero should be visually impressive and establish a luxury mountain retreat identity.

SECTION B — ABOUT HOTEL SAPPHIRE INN

Create a beautiful two-column editorial layout.

Left side:

Large hotel photograph.
Elegant image frame.
Subtle image hover effect.

Right side:

Small section label: ABOUT THE PROPERTY.
Premium heading:

"A Hillside Retreat with a View to Remember"

Description:

"Set amidst the beautiful hills of Mehragaon, Hotel Sapphire Inn offers a peaceful escape in Bhimtal, Uttarakhand. Located along the route between Bhimtal Lake and Kainchi Dham, the hotel combines comfortable accommodation with the natural beauty of the Kumaon hills.

From spacious rooms and private balconies to charming wooden cottages and warm hospitality, every part of the experience is designed to make your Himalayan getaway memorable."

Highlight Features
Hilltop location.
Panoramic valley views.
Private balconies and sit-out areas.
Comfortable accommodation.
Wooden cottages.
On-site multi-cuisine restaurant.
Convenient access to Bhimtal and Kainchi Dham.

CTA: Discover the Experience.

SECTION C — PREMIUM ROOMS & ACCOMMODATION

Create an elegant luxury accommodation showcase.

Heading:

"Find Your Perfect Mountain Stay"

Subtitle:

"Choose from comfortable rooms and charming cottage-style accommodation, each designed to make your time in the Kumaon hills relaxing and memorable."

Create four premium accommodation cards.

1. Deluxe Double Bed Room

Description:

"An inviting accommodation option for guests seeking a comfortable and relaxing stay in the hills. Enjoy the peaceful surroundings and private sit-out experience."

Reported indicative price range:

₹2,418–₹3,272 per night.

2. Executive Double Bed Room

Description:

"Enjoy a comfortable stay with thoughtfully designed interiors and beautiful surrounding hill views."

Reported indicative price range:

₹2,902–₹3,682 per night.

3. Wooden Cottage

Description:

"Experience a charming cottage-style mountain stay surrounded by the natural beauty of Bhimtal."

Reported indicative range:

₹9,000–₹15,561 per night for larger cottage and suite configurations, depending on occupancy and booking platform.

4. Eeja Residency Family Suites

Description:

"Explore spacious family accommodation with larger configurations designed for group and family travel."

Reported configurations include two-bedroom suites for up to six guests.

Reported indicative range:

₹9,000–₹15,561 per night for larger accommodation configurations, subject to occupancy and availability.

Room Card Requirements

Each card should have:

Large original local photograph.
Room name.
Elegant short description.
Mountain-view or balcony indicator where applicable.
Indicative pricing label where relevant.
Enquire Now button.
Smooth hover image zoom.
Premium card layout.

Important:

Prices are indicative reported ranges, not guaranteed live rates.
Clearly mention that prices vary according to date, occupancy, taxes, and booking platform.
Do not invent room dimensions.
Do not invent bed sizes.
Do not promise identical views from every room.
All room categories and availability must be confirmed directly.

Add a general booking CTA beneath the room collection.

SECTION D — PRIVATE BALCONIES & VALLEY VIEWS

Create a visually stunning full-width photography section.

Heading:

"Wake Up to the Beauty of the Kumaon Hills"

Description:

"Let the beauty of the surrounding valleys become part of your stay. Hotel Sapphire Inn offers rooms with private balconies or sit-out areas overlooking the scenic Kumaon hills and valley landscapes."

Highlight:

Private balconies.
Scenic valley surroundings.
Hilltop atmosphere.
Outdoor sit-out spaces.
Beautiful natural landscapes.
Peaceful morning and evening experiences.

Use the best supplied balcony and mountain photographs.

Create an editorial image layout with:

One large cinematic photograph.
Two smaller supporting photographs.
Elegant overlay typography.

Add subtle parallax effects.

SECTION E — WOODEN COTTAGES & FAMILY STAYS

Create a separate premium section highlighting cottage accommodation.

Heading:

"A Charming Cottage Experience in the Hills"

Description:

"Discover a different way to experience Bhimtal with charming wooden cottage accommodation and spacious family-suite options. Designed for guests who want extra room to relax, these larger accommodation options offer an inviting mountain getaway."

Highlight:

Wooden cottage accommodation.
Larger family configurations.
Two-bedroom Eeja Residency family-suite option.
Accommodation options for groups of up to six guests in reported configurations.

Use supplied cottage photographs.

Do not invent cottage facilities or interiors that have not been confirmed.

CTA: Enquire About Cottages.

SECTION F — RESTAURANT & DINING EXPERIENCE

Create a premium dining section.

Heading:

"A Taste of the Hills, Served with Hospitality"

Description:

"Enjoy convenient dining at the hotel's on-site multi-cuisine restaurant. Discover reported Kumaoni and North Indian food options, freshly prepared meals, and the comfort of in-house dining during your mountain getaway."

Highlight:

Multi-cuisine restaurant.
Kumaoni food options.
North Indian dishes.
Complimentary breakfast options.
Room service.
Convenient in-house dining.

Use supplied restaurant and food photographs if available.

Do not invent a detailed menu, food prices, restaurant timings, or specific dishes.

CTA: Enquire About Dining.

SECTION G — AMENITIES & HOTEL FACILITIES

Create an attractive premium icon-based facilities grid.

Heading:

"Everything You Need for a Comfortable Stay"

Display these reported facilities:

Complimentary Wi-Fi.
Free On-Site Parking.
On-Site Restaurant.
Complimentary Breakfast Options.
Room Service.
24-Hour Front Desk.
Laundry Service.
Garden & Lawn Areas.
Conference & Banquet Hall.
Game Room.
Doctor on Call.
Travel Desk Support.

Additional experiences to enquire about:

Bonfire arrangements.
Paragliding assistance.
Local sightseeing support.

Use Lucide icons.

Create beautiful cards with subtle borders, hover elevation, and elegant icon containers.

Only show facilities as reported features, and advise guests to confirm seasonal availability and arrangements directly.

SECTION H — EXPERIENCES & NEARBY ATTRACTIONS

Create a beautiful destination showcase.

Heading:

"Explore the Best of Bhimtal & Kainchi Dham"

Supporting text:

"Discover the natural beauty, spiritual destinations, and peaceful attractions surrounding the Kumaon region."

Create attractive destination cards.

1. Bhimtal Lake

Description:

"Explore the beautiful lake surrounded by Kumaon hills and enjoy the scenic atmosphere of one of the region's popular destinations."

Hotel proximity: Approximately 3.5–5 km from Bhimtal town centre/lake.

2. Kainchi Dham

Description:

"Visit the renowned spiritual ashram associated with Neem Karoli Baba and experience the peaceful atmosphere of this important pilgrimage destination."

Do not invent an exact distance or journey time.

3. Mehragaon Hills

Description:

"Enjoy the peaceful hilltop surroundings and beautiful natural setting around Hotel Sapphire Inn."

4. Bhimtal Town

Description:

"Discover local markets, lakeside surroundings, and the relaxed atmosphere of Bhimtal."

5. Nainital

Description:

"Explore the famous hill station known for its lake, scenic viewpoints, and lively mountain-town atmosphere."

Do not invent exact distances or travel times for attractions without verified information.

Use original supplied photographs where available.

If no suitable photographs are supplied, use attractive CSS destination cards instead of random external imagery.

SECTION I — LOCATION & CONNECTIVITY

Create a sophisticated location information section.

Heading:

"Well Connected to the Beautiful Kumaon Region"

Description:

"Located in Mehragaon Hills, Bhagtpura, Hotel Sapphire Inn offers convenient road access between Bhimtal Lake and Kainchi Dham."

Display reported connectivity information:

Bhimtal Town Centre / Lake: Approximately 3.5–5 km.
Kathgodam Railway Station: Approximately 22–25 km.
Pantnagar Airport: Approximately 38–50 km.

Mention that all distances are approximate reported figures and actual travel routes may vary.

Mention that personal transport or local taxis can be helpful when travelling around the property and nearby attractions.

Create an attractive information card layout with icons.

SECTION J — GUEST REVIEWS & EXPERIENCE

Create an elegant guest feedback section.

Heading:

"Hospitality That Guests Remember"

Display:

4.5 / 5

767 Google Reviews

Create a premium rating presentation with gold stars.

Highlight reported guest feedback:

Panoramic valley views from private balconies.
Spacious parking.
Attentive hotel staff.
Comfortable rooms.
Appreciated food experience.
Scenic hillside surroundings.

Add a subtle transparency section:

"Some guests have noted that maintenance and bathroom fixtures can vary in older deluxe rooms. Travellers may also find personal transport or local taxis helpful due to the hillside location."

Important:

Never invent guest names.
Never fabricate customer testimonials.
Never generate fake review quotes.
Never invent additional review counts.
Do not use fake guest photographs.

Use a premium editorial review-inspired layout based only on the supplied information.

SECTION K — PHOTO GALLERY

Create a visually rich hotel photography gallery.

Heading:

"A Glimpse of Your Stay"

Display all suitable supplied photographs.

Suggested gallery categories:

Hotel Exterior.
Deluxe Rooms.
Executive Rooms.
Private Balconies.
Wooden Cottages.
Family Suites.
Restaurant.
Gardens & Lawns.
Valley Views.
Surrounding Mountains.

Requirements:

Beautiful masonry or editorial grid.
Responsive image sizes.
Smooth hover zoom.
Click-to-open lightbox.
Next and previous controls.
Close button.
Keyboard navigation where supported.
Mobile-friendly gallery.
Elegant image transitions.

Use direct local image imports only.

No JSON arrays, no Base64, no image configuration files, and no external stock image URLs.

SECTION L — BOOKING ENQUIRY EXPERIENCE

Create a premium booking section with a forest-green background, elegant typography, and modern form controls.

Heading:

"Your Mountain Getaway Starts Here"

Supporting description:

"Planning a relaxing stay in Bhimtal or a visit to Kainchi Dham? Share your travel dates and room preferences with us to enquire about availability and booking options."

Booking Form Fields
Guest Full Name.
Mobile Number.
Email Address (optional).
Check-in Date.
Check-out Date.
Number of Adults.
Number of Children.
Preferred Accommodation.
Additional Message.

Accommodation dropdown:

Deluxe Double Bed Room.
Executive Double Bed Room.
Wooden Cottage.
Eeja Residency Family Suite.
Any Available Accommodation.
Form Functionality
Validate all required fields.
Validate the phone number.
Check-in date cannot be in the past.
Check-out must be after check-in.
Show clear inline validation messages.
Display submission feedback.
Generate a complete WhatsApp enquiry.
Do not claim that the booking is confirmed.
Do not claim that room availability has been checked.
Do not invent room prices.
WhatsApp Integration

Primary WhatsApp / phone number:

919719893001

Generate a WhatsApp message containing:

Guest name.
Phone number.
Email.
Check-in.
Check-out.
Adults.
Children.
Accommodation preference.
Additional message.

Use URL encoding when constructing the WhatsApp message.

WhatsApp URL format:

https://wa.me/919719893001?text=...

After submission, open the WhatsApp enquiry link.

Provide an additional Call Hotel option.

SECTION M — CHECK-IN & CHECK-OUT INFORMATION

Create an elegant two-card section.

Heading:

"Plan Your Arrival"

Display:

Check-in: 1:00 PM.

Check-out: 11:00 AM.

Important information:

"Some booking platforms list check-out at 12:00 PM. Please confirm the exact applicable check-out time directly with the property before arrival."

Mention the reported availability of a 24-hour front desk.

Use elegant clock icons and beautiful typography.

SECTION N — FREQUENTLY ASKED QUESTIONS

Create a beautiful interactive FAQ accordion.

Include:

Where is Hotel Sapphire Inn located?
How far is the hotel from Bhimtal Lake?
Is the hotel conveniently located for visiting Kainchi Dham?
What room categories are available?
Does every room have a private balcony?
Are wooden cottages available?
Does the hotel have an on-site restaurant?
Is complimentary breakfast available?
Does the property offer free parking?
What are the check-in and check-out timings?
Is Wi-Fi available?
How can I enquire about room availability?
How can I reach the hotel from Kathgodam?
Are family suites available?

Provide answers using supplied information.

For changing details such as room availability, current prices, breakfast arrangements, and seasonal facilities, advise guests to contact the hotel directly.

Use smooth accordion transitions and accessible buttons.

SECTION O — CONTACT & GOOGLE MAPS

Create a premium contact section.

Heading:

"We Look Forward to Welcoming You"

Display:

Hotel Sapphire Inn

Mehragaon Hills, Bhagtpura, Bhimtal, District Nainital, Uttarakhand 263136, India.

Contact Numbers

Primary:

+91 97198 93001

Additional:

+91 81919 00102

+91 98104 44169

+91 95577 17341

Contact Buttons
Call Now.
WhatsApp Enquiry.
Get Directions.
Google Map

Embed the exact supplied Google Maps URL.

Requirements:

Responsive iframe.
Rounded corners.
Elegant map container.
Proper mobile height.
Lazy loading.
Full-width premium layout.

Do not replace the supplied location with an unrelated map.

SECTION P — PREMIUM FOOTER

Create a sophisticated deep forest-green footer.

Branding

Hotel Sapphire Inn

"Discover peaceful hillside hospitality, panoramic Kumaon valley views, comfortable accommodation, and memorable mountain experiences in Bhimtal, Uttarakhand."

Quick Links
Home.
About.
Rooms.
Cottages.
Dining.
Amenities.
Destinations.
Gallery.
Contact.

Every link must navigate to the corresponding section of the same homepage.

Contact

Hotel Sapphire Inn, Mehragaon Hills, Bhagtpura, Bhimtal, Uttarakhand 263136, India.

Primary Phone: +91 97198 93001.

Footer CTA
Book Your Stay.
Call Now.
Get Directions.

Copyright:

© 2026 Hotel Sapphire Inn. All Rights Reserved.

5. PREMIUM NAVIGATION

Create a beautiful sticky navigation bar.

Desktop navigation:

Home.
About.
Rooms.
Cottages.
Dining.
Amenities.
Experiences.
Gallery.
Contact.

Right-side button:

Book Your Stay

Requirements:

Transparent navbar on the hero.
Changes to elegant ivory background when scrolling.
Smooth scrolling.
Active section highlighting.
Mobile hamburger navigation.
Animated menu opening and closing.
Responsive layout.
All navigation links remain on the same page.
6. ANIMATION & INTERACTION REQUIREMENTS

Create a premium and lightweight animation system.

Include:

Automatic hero slideshow.
Smooth image transitions.
Hero heading entrance animations.
Scroll-triggered reveal animations.
Fade-in and slide-up effects.
Subtle parallax mountain section.
Room image hover zoom.
Gallery lightbox.
Elegant button hover effects.
Card transitions.
FAQ accordion animations.
Sticky navbar transitions.
Floating mobile call button.
Floating WhatsApp button.

Use CSS animations and Intersection Observer where suitable.

Respect reduced-motion preferences.

Avoid heavy animation libraries unless already installed.

7. RESPONSIVE DESIGN

Ensure excellent presentation on:

Large desktop.
Standard desktop.
Laptop.
Tablet.
Mobile phones.

Mobile-specific requirements:

Proper hero image cropping.
Readable premium typography.
Easy hamburger menu.
Responsive room cards.
Mobile-friendly gallery.
Full-width booking buttons where suitable.
Easy date inputs.
Proper spacing.
Responsive Google Map.
No horizontal overflow.
Floating call and WhatsApp buttons.
8. SEO & TECHNICAL REQUIREMENTS

Use the existing project framework and architecture.

Requirements:

React components.
Clean reusable code.
Semantic HTML5.
Lucide icons if available.
Optimized image loading.
Lazy loading below the fold.
Descriptive alt attributes.
Accessible form controls.
Functional phone links.
Functional WhatsApp enquiry.
Functional map.
No broken image paths.
No unnecessary dependencies.
No browser console errors.
SEO Title

Hotel Sapphire Inn Bhimtal | Valley View Hotel Near Kainchi Dham

Meta Description

Discover Hotel Sapphire Inn in Bhimtal, Uttarakhand. Enjoy panoramic valley views, private balconies, wooden cottages, comfortable rooms, and convenient access to Kainchi Dham.

Structured Data

Implement suitable Hotel and LocalBusiness structured data using verified business details.

Use:

Hotel name.
Address.
Telephone numbers.
Hotel category.
Geographic coordinates based on the supplied map information.

Use the supplied 4.5 rating and 767 reviews only where the structured data and review-source requirements are appropriate.

Do not invent opening hours, live room prices, or availability.

9. PROJECT STRUCTURE

Maintain the existing application architecture.

Use reusable React components such as:

Navbar.
HeroSection.
AboutSection.
RoomsSection.
CottageSection.
ValleyViewsSection.
DiningSection.
AmenitiesSection.
DestinationsSection.
ReviewsSection.
GallerySection.
BookingSection.
TimingsSection.
FAQSection.
ContactSection.
Footer.
FloatingContactButtons.

All components must appear on one homepage.

Do not create separate routes or additional pages.

10. FINAL TESTING CHECKLIST

Before completing the project:

Inspect the entire existing project.
Inspect all files in src/assets/.
Identify the actual supplied photographs.
Use original local photographs wherever available.
Keep photographs in normal PNG/JPG/WEBP format.
Import photographs directly into React components.
Never create JSON image files.
Search the entire project for JSON-based image loading and remove it.
Verify that all image imports resolve.
Test hero slideshow.
Test sticky navigation.
Test every section navigation link.
Test booking form validation.
Test WhatsApp enquiry message generation.
Test all telephone links.
Test Google Maps embed.
Test gallery lightbox.
Test FAQ accordion.
Check mobile, tablet, and desktop responsiveness.
Fix all console errors and broken layouts.

Do not claim testing has been completed unless it has actually been performed.

FINAL DESIGN EXPECTATION

The finished website must look like a premium Himalayan hilltop resort website.

It should feature:

Cinematic mountain-view hero.
Elegant hotel introduction.
Premium room showcases.
Wooden cottage experience.
Private balcony and valley-view section.
Restaurant and dining presentation.
Luxury amenities grid.
Nearby destination showcase.
Guest ratings.
Beautiful local photo gallery.
Functional booking enquiry.
WhatsApp integration.
Google Maps integration.
FAQ section.
Elegant forest-green footer.
Smooth animations.
Exceptional mobile responsiveness.

STRICT FINAL INSTRUCTION:

Build ONE COMPLETE SINGLE-PAGE WEBSITE.

Do not create multiple pages.

Do not use JSON images.

Do not convert images into JSON.

Do not convert images into Base64.

Use original photographs as normal PNG/JPG/WEBP files and import them directly into React components.

Never use random stock photography when local hotel photographs are available.

The final website must be visually outstanding, professionally coded, responsive, SEO-friendly, and ready for real hotel customers.

REMEMBER: NO JSON IMAGES UNDER ANY CIRCUMSTANCES. ONLY NORMAL IMAGE FILES AND DIRECT REACT IMPORTS.

This project was built with [Lovable](https://lovable.dev).

## Build with Lovable

Continue developing this project in the [Lovable editor](https://lovable.dev/projects/4f88303b-5dd2-4f14-9ce9-024144a92af5).

- **Ship faster**: describe what you want to build and Lovable handles the code.
- **Stay in sync**: every change made in Lovable is committed straight to this repository.
- **Full ownership**: this code is yours. Push to `main` on GitHub and your changes sync back into Lovable, ready for your next prompt.

## Development

Prefer working locally? You need Node.js and npm — [install with nvm](https://github.com/nvm-sh/nvm#installing-and-updating).

```sh
git clone <this-repository-url>
cd <repository-name>
npm i
npm run dev
```
