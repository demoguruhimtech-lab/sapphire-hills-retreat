import {
  ArrowDown,
  ArrowDownRight,
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Bell,
  Building2,
  CalendarDays,
  Car,
  Check,
  ChevronDown,
  Clock3,
  Coffee,
  Compass,
  Flame,
  Gamepad2,
  Landmark,
  Leaf,
  MapPin,
  Menu,
  MessageCircle,
  Mountain,
  ParkingCircle,
  Phone,
  Plane,
  Star,
  Stethoscope,
  TrainFront,
  Trees,
  Utensils,
  Waves,
  Wifi,
  X,
  type LucideIcon,
} from "lucide-react";
import { useEffect, useRef, useState, type FormEvent } from "react";

import familySuite from "@/assets/family-suite-living-room.png";
import hilltopVerandah from "@/assets/hilltop-verandah.png";
import hotelBalconyRoom from "@/assets/hotel-balcony-room.png";
import hotelExterior from "@/assets/hotel-exterior.png";
import hotelGardenSign from "@/assets/hotel-garden-sign.png";
import restaurantDiningRoom from "@/assets/restaurant-dining-room.png";
import woodenBalconyRoom from "@/assets/wooden-balcony-room.png";
import woodenCottageSuite from "@/assets/wooden-cottage-suite.png";
import {
  bookingAccommodationOptions,
  createBookingSchema,
  createWhatsAppEnquiryUrl,
  type BookingDetails,
} from "@/lib/booking-validation";

const telephone = "tel:+919719893001";
const whatsapp = "https://wa.me/919719893001";
const directions =
  "https://www.google.com/maps/search/?api=1&query=Hotel+Sapphire+Inn+Bhimtal+Kainchi+Dham";

const navigationLinks = [
  { label: "Home", id: "home" },
  { label: "About", id: "about" },
  { label: "Rooms", id: "rooms" },
  { label: "Cottages", id: "cottages" },
  { label: "Dining", id: "dining" },
  { label: "Amenities", id: "amenities" },
  { label: "Experiences", id: "experiences" },
  { label: "Gallery", id: "gallery" },
  { label: "Contact", id: "contact" },
];

const sectionIds = [
  "home",
  "about",
  "rooms",
  "views",
  "cottages",
  "dining",
  "amenities",
  "experiences",
  "location",
  "reviews",
  "gallery",
  "booking",
  "timings",
  "faq",
  "contact",
];

export function HotelSapphireInn() {
  useRevealOnScroll();

  return (
    <div className="hotel-site">
      <HotelNavigation />
      <main>
        <HeroSection />
        <AboutSection />
        <RoomsSection />
        <ValleyViewsSection />
        <CottagesSection />
        <DiningSection />
        <AmenitiesSection />
        <ExperiencesSection />
        <LocationSection />
        <ReviewsSection />
        <GallerySection />
        <BookingSection />
        <CheckInSection />
        <FaqSection />
        <ContactSection />
      </main>
      <HotelFooter />
      <FloatingContactButtons />
    </div>
  );
}

function useRevealOnScroll() {
  useEffect(() => {
    const revealElements = document.querySelectorAll<HTMLElement>(".reveal");
    document.documentElement.classList.add("reveal-active");

    if (!("IntersectionObserver" in window)) {
      revealElements.forEach((element) => element.classList.add("is-visible"));
      return () => document.documentElement.classList.remove("reveal-active");
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        }
      },
      { threshold: 0.1 },
    );

    revealElements.forEach((element) => observer.observe(element));

    return () => {
      observer.disconnect();
      document.documentElement.classList.remove("reveal-active");
    };
  }, []);
}

function HotelNavigation() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeSection, setActiveSection] = useState("home");
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const updateScroll = () => setIsScrolled(window.scrollY > 24);
    updateScroll();
    window.addEventListener("scroll", updateScroll, { passive: true });
    return () => window.removeEventListener("scroll", updateScroll);
  }, []);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleSections = entries.filter((entry) => entry.isIntersecting);
        visibleSections.sort(
          (first, second) => first.boundingClientRect.top - second.boundingClientRect.top,
        );
        const visible = visibleSections[0];
        if (visible?.target.id) setActiveSection(visible.target.id);
      },
      { rootMargin: "-27% 0px -63% 0px", threshold: 0 },
    );

    for (const id of sectionIds) {
      const section = document.getElementById(id);
      if (section) observer.observe(section);
    }

    return () => observer.disconnect();
  }, []);

  function closeMenu() {
    setMenuOpen(false);
  }

  return (
    <header className={`site-nav${isScrolled ? " is-scrolled" : ""}`}>
      <div className="nav-inner">
        <a
          className="brand-lockup"
          href="#home"
          onClick={closeMenu}
          aria-label="Hotel Sapphire Inn home"
        >
          <span className="brand-monogram" aria-hidden="true">
            S
          </span>
          <span className="brand-copy">
            <strong>Hotel Sapphire Inn</strong>
            <span>BHIMTAL · UTTARAKHAND</span>
          </span>
        </a>

        <nav className="desktop-nav" aria-label="Main navigation">
          {navigationLinks.map((link) => (
            <a
              key={link.id}
              href={`#${link.id}`}
              className={activeSection === link.id ? "nav-link is-active" : "nav-link"}
            >
              {link.label}
            </a>
          ))}
        </nav>

        <a className="nav-booking" href="#booking">
          <span>Book your stay</span>
          <ArrowUpRight size={15} strokeWidth={1.7} aria-hidden="true" />
        </a>

        <button
          className="mobile-menu-toggle"
          type="button"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-site-navigation"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? <X size={21} /> : <Menu size={21} />}
        </button>
      </div>

      <nav
        className={`mobile-nav${menuOpen ? " is-open" : ""}`}
        id="mobile-site-navigation"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        {navigationLinks.map((link) => (
          <a
            key={link.id}
            href={`#${link.id}`}
            className={activeSection === link.id ? "mobile-nav-link is-active" : "mobile-nav-link"}
            onClick={closeMenu}
            tabIndex={menuOpen ? 0 : -1}
          >
            {link.label}
            <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        ))}
        <a
          className="mobile-nav-booking"
          href="#booking"
          onClick={closeMenu}
          tabIndex={menuOpen ? 0 : -1}
        >
          Enquire about your stay <ArrowRight size={17} aria-hidden="true" />
        </a>
      </nav>
    </header>
  );
}

function HeroSection() {
  const [activeSlide, setActiveSlide] = useState(0);
  const photo =
    activeSlide === 0
      ? hotelGardenSign
      : activeSlide === 1
        ? hilltopVerandah
        : activeSlide === 2
          ? hotelExterior
          : woodenBalconyRoom;
  const alt =
    activeSlide === 0
      ? "Hotel Sapphire Inn beside its landscaped hillside garden"
      : activeSlide === 1
        ? "Open hotel verandah overlooking the green hills of Bhimtal"
        : activeSlide === 2
          ? "The Hotel Sapphire Inn building among the Kumaon hills"
          : "Wood-panelled guest room opening onto a balcony and the hills";

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const intervalId = window.setInterval(() => {
      setActiveSlide((current) => (current + 1) % 4);
    }, 7500);
    return () => window.clearInterval(intervalId);
  }, []);

  function moveSlide(direction: number) {
    setActiveSlide((current) => (current + direction + 4) % 4);
  }

  return (
    <section className="hero-section" id="home" aria-label="Hotel Sapphire Inn, Bhimtal">
      <img
        className="hero-background"
        key={activeSlide}
        src={photo}
        alt={alt}
        fetchPriority="high"
      />
      <div className="hero-shade" aria-hidden="true" />
      <div className="hero-inner">
        <p className="hero-kicker">
          <span className="kicker-line" /> WELCOME TO HOTEL SAPPHIRE INN
        </p>
        <h1>Discover a beautiful escape above the Kumaon valleys.</h1>
        <p className="hero-description">
          Find your quiet corner in the hills: private balconies, warm wooden rooms, and the easy,
          unhurried feeling of a Bhimtal stay.
        </p>
        <a
          className="hero-rating"
          href="#reviews"
          aria-label="Rated 4.5 out of 5 from 767 Google reviews"
        >
          <span className="hero-rating-star" aria-hidden="true">
            ★
          </span>
          <span>
            <strong>4.5 / 5</strong>
            <span className="rating-divider">·</span> 767 Google reviews
          </span>
          <ArrowUpRight size={15} aria-hidden="true" />
        </a>
        <div className="hero-actions">
          <a className="button button-ivory" href="#about">
            Explore the hotel <ArrowDownRight size={16} aria-hidden="true" />
          </a>
          <a className="button button-outline-light" href="#rooms">
            Discover our rooms
          </a>
        </div>
        <div className="hero-secondary-actions">
          <a href="#booking">
            Book your stay <ArrowUpRight size={13} aria-hidden="true" />
          </a>
          <span className="hero-secondary-separator" aria-hidden="true" />
          <a href={directions} target="_blank" rel="noreferrer">
            Get directions <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        </div>
        <p className="hero-location">
          <MapPin size={14} aria-hidden="true" /> MEHRAGAON HILLS <span>·</span> BHIMTAL{" "}
          <span>·</span> UTTARAKHAND
        </p>
      </div>

      <div className="hero-bottom-row">
        <a className="scroll-cue" href="#about">
          <span>SCROLL TO DISCOVER</span>
          <ArrowDown size={16} aria-hidden="true" />
        </a>
        <div className="hero-controls" aria-label="Hero photographs">
          <button
            type="button"
            className="hero-arrow"
            aria-label="Previous photograph"
            onClick={() => moveSlide(-1)}
          >
            <ArrowLeft size={17} />
          </button>
          <div className="hero-dots">
            {[0, 1, 2, 3].map((slide) => (
              <button
                key={slide}
                type="button"
                aria-label={`Show photograph ${slide + 1}`}
                aria-current={activeSlide === slide ? "true" : undefined}
                className={`hero-dot${activeSlide === slide ? " is-active" : ""}`}
                onClick={() => setActiveSlide(slide)}
              />
            ))}
          </div>
          <button
            type="button"
            className="hero-arrow"
            aria-label="Next photograph"
            onClick={() => moveSlide(1)}
          >
            <ArrowRight size={17} />
          </button>
          <span className="hero-slide-number">
            0{activeSlide + 1} <span>/</span> 04
          </span>
        </div>
      </div>
      <div className="hero-vertical-note" aria-hidden="true">
        A HILLSIDE RETREAT · EST. BHIMTAL
      </div>
    </section>
  );
}

function SectionHeading({
  eyebrow,
  title,
  description,
  align = "left",
}: {
  eyebrow: string;
  title: string;
  description?: string;
  align?: "left" | "center";
}) {
  return (
    <div className={`section-heading section-heading-${align} reveal`}>
      <span className="eyebrow">
        <span />
        {eyebrow}
      </span>
      <h2>{title}</h2>
      {description ? <p>{description}</p> : null}
    </div>
  );
}

function AboutSection() {
  const highlights = [
    "A quiet hilltop setting in Mehragaon",
    "Panoramic valley surroundings",
    "Private balconies and sit-out options",
    "Comfortable rooms and wooden cottages",
    "An on-site multi-cuisine restaurant",
    "Road access between Bhimtal and Kainchi Dham",
  ];

  return (
    <section className="section about-section" id="about">
      <div className="content-wrap about-grid">
        <div className="about-photo-wrap reveal">
          <figure className="about-photo-frame">
            <img
              src={hotelExterior}
              alt="Hotel Sapphire Inn exterior among the surrounding hills"
              loading="lazy"
            />
          </figure>
          <div className="photo-index-note">
            <span>THE SETTING</span>
            <span>29°22′ N · 79°32′ E</span>
          </div>
          <div className="about-photo-caption">
            <Leaf size={17} aria-hidden="true" />
            <span>Find a little room to breathe.</span>
          </div>
        </div>
        <div className="about-copy reveal">
          <SectionHeading
            eyebrow="About the property"
            title="A hillside retreat with a view to remember."
            description="Set among the Mehragaon Hills, Hotel Sapphire Inn offers a slower kind of stay in Bhimtal, Uttarakhand. Along the route between Bhimtal Lake and Kainchi Dham, the property brings together comfortable accommodation and the beauty of the Kumaon hills."
          />
          <p className="body-copy">
            From warm, wood-panelled rooms and private balcony options to welcoming cottages and
            thoughtful hospitality, the details invite you to settle in and enjoy your time in the
            mountains.
          </p>
          <ul className="check-list">
            {highlights.map((highlight) => (
              <li key={highlight}>
                <Check size={15} aria-hidden="true" />
                <span>{highlight}</span>
              </li>
            ))}
          </ul>
          <a className="text-link" href="#views">
            Discover the experience <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function RoomsSection() {
  return (
    <section className="section rooms-section" id="rooms">
      <div className="content-wrap">
        <div className="section-intro-row reveal">
          <SectionHeading
            eyebrow="Stay a while"
            title="Find your perfect mountain stay."
            description="Comfortable rooms, wood-panelled spaces, and family configurations — find the accommodation that feels right for your time in the Kumaon hills."
          />
          <a className="text-link intro-link" href="#booking">
            Ask about your dates <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>

        <div className="room-grid">
          <RoomCard
            number="01"
            name="Deluxe Double Bed Room"
            description="An inviting place to unwind, with peaceful hill surroundings and a comfortable private sit-out experience."
            price="₹2,418–₹3,272"
            image={hotelBalconyRoom}
            alt="Deluxe guest bedroom with a large picture window opening toward the hills"
            tag="Comfort in the hills"
          />
          <RoomCard
            number="02"
            name="Executive Double Bed Room"
            description="Thoughtfully finished interiors and a warm, wood-accented retreat after a day around Bhimtal."
            price="₹2,902–₹3,682"
            image={woodenBalconyRoom}
            alt="Wood-panelled executive bedroom with a private balcony and surrounding greenery"
            tag="Woodland outlooks"
          />
          <RoomCard
            number="03"
            name="Wooden Cottage"
            description="A charming cottage-style mountain stay, surrounded by the natural calm of Bhimtal."
            price="₹9,000–₹15,561"
            image={woodenCottageSuite}
            alt="Warm timber cottage-style suite with a private balcony opening toward green hills"
            tag="Cottage-style stay"
          />
          <RoomCard
            number="04"
            name="Eeja Residency Family Suites"
            description="Roomier options for families and groups, including reported two-bedroom configurations for up to six guests."
            price="₹9,000–₹15,561"
            image={familySuite}
            alt="Spacious family-suite living room with wood detailing and dining seating"
            tag="Larger family stays"
          />
        </div>

        <p className="price-disclaimer">
          Indicative reported ranges only; not live or guaranteed rates. Prices vary by date,
          occupancy, taxes, and booking platform. Please confirm the room category, inclusions, and
          current price directly with the hotel.
        </p>
        <div className="rooms-bottom-cta">
          <span>Found your kind of stay?</span>
          <a className="button button-dark" href="#booking">
            Enquire about a stay <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

function RoomCard({
  number,
  name,
  description,
  price,
  image,
  alt,
  tag,
}: {
  number: string;
  name: string;
  description: string;
  price: string;
  image: string;
  alt: string;
  tag: string;
}) {
  return (
    <article className="room-card reveal">
      <a className="room-photo" href="#booking" aria-label={`Enquire about ${name}`}>
        <img src={image} alt={alt} loading="lazy" />
        <span className="room-number">{number}</span>
        <span className="room-photo-link" aria-hidden="true">
          <ArrowUpRight size={19} />
        </span>
      </a>
      <div className="room-content">
        <div className="room-card-topline">
          <span>{tag}</span>
          <span className="room-inquiry-label">ASK FOR AVAILABILITY</span>
        </div>
        <h3>{name}</h3>
        <p>{description}</p>
        <div className="room-card-bottom">
          <span className="room-price">
            <strong>{price}</strong>
            <span>indicative / night</span>
          </span>
          <a className="room-enquire" href="#booking" aria-label={`Enquire about ${name}`}>
            <ArrowUpRight size={17} />
          </a>
        </div>
      </div>
    </article>
  );
}

function ValleyViewsSection() {
  return (
    <section className="views-section" id="views">
      <div className="views-photo-wrap">
        <img
          className="views-photo"
          src={hilltopVerandah}
          alt="The hotel's open verandah and a green, misty valley in the Kumaon hills"
          loading="lazy"
        />
        <div className="views-photo-shade" aria-hidden="true" />
        <div className="views-copy reveal">
          <span className="eyebrow eyebrow-light">
            <span />A ROOM WITH A VIEW
          </span>
          <h2>Wake up to the beauty of the Kumaon hills.</h2>
          <p>
            Let the surrounding valleys become part of your stay. Some rooms offer private balconies
            or sit-out areas for a quieter view of the hills.
          </p>
          <a className="button button-ivory" href="#booking">
            Ask about balcony rooms <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="views-image-caption">
          <span>MEHRAGAON HILLS</span>
          <span>BHIMTAL, UTTARAKHAND</span>
        </div>
      </div>
      <div className="content-wrap view-detail-row">
        <p>Slow mornings. Cool evening air. A place to take in the hills at your own pace.</p>
        <div className="view-supporting-photos">
          <figure>
            <img
              src={hotelBalconyRoom}
              alt="Guest room with a broad window and balcony access"
              loading="lazy"
            />
            <figcaption>Private sit-out options</figcaption>
          </figure>
          <figure>
            <img
              src={hotelGardenSign}
              alt="The hotel's garden and sign among the hillside greenery"
              loading="lazy"
            />
            <figcaption>Room to breathe outdoors</figcaption>
          </figure>
        </div>
        <span className="view-fact">A HILLSIDE SETTING, NOT JUST A ROOM</span>
      </div>
    </section>
  );
}

function CottagesSection() {
  return (
    <section className="section cottage-section" id="cottages">
      <div className="content-wrap cottage-grid">
        <div className="cottage-copy reveal">
          <SectionHeading
            eyebrow="A little more room"
            title="A charming cottage experience in the hills."
            description="Discover another way to experience Bhimtal with wood-panelled cottage-style accommodation and spacious family-suite options. Settle in, find your rhythm, and enjoy time together in the hills."
          />
          <div className="cottage-highlights">
            <p>
              <span>01</span>Wooden cottage accommodation
            </p>
            <p>
              <span>02</span>Larger family configurations
            </p>
            <p>
              <span>03</span>Two-bedroom suite options
            </p>
            <p>
              <span>04</span>Reported family setups for up to six guests
            </p>
          </div>
          <p className="small-note">
            Specific layouts, facilities, occupancy, and availability vary. Please check directly
            before you book.
          </p>
          <a className="text-link" href="#booking">
            Enquire about cottages <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="cottage-photos reveal">
          <figure className="cottage-photo-main">
            <img
              src={woodenCottageSuite}
              alt="Wooden cottage-style suite with warm timber walls and hill-facing balcony"
              loading="lazy"
            />
            <figcaption>Wooden cottage-style stay</figcaption>
          </figure>
          <figure className="cottage-photo-detail">
            <img
              src={familySuite}
              alt="Living and dining area in a larger family-suite configuration"
              loading="lazy"
            />
            <figcaption>Room to gather together</figcaption>
          </figure>
          <div className="cottage-stamp">
            <span>A SLOWER</span>
            <span>KIND OF</span>
            <strong>stay</strong>
            <Leaf size={18} aria-hidden="true" />
          </div>
        </div>
      </div>
    </section>
  );
}

function DiningSection() {
  return (
    <section className="section dining-section" id="dining">
      <div className="content-wrap dining-grid">
        <div className="dining-photo reveal">
          <img
            src={restaurantDiningRoom}
            alt="Hotel Sapphire Inn multi-cuisine restaurant dining room"
            loading="lazy"
          />
          <span className="dining-photo-label">
            <Utensils size={15} aria-hidden="true" /> AT THE HOTEL
          </span>
        </div>
        <div className="dining-copy reveal">
          <SectionHeading
            eyebrow="A seat at the table"
            title="A taste of the hills, served with hospitality."
            description="Enjoy the convenience of dining at the hotel's on-site multi-cuisine restaurant, with reported Kumaoni and North Indian food options during your mountain stay."
          />
          <div className="dining-offerings">
            <span>
              <Utensils size={18} aria-hidden="true" /> Multi-cuisine dining
            </span>
            <span>
              <Coffee size={18} aria-hidden="true" /> Breakfast options
            </span>
            <span>
              <Bell size={18} aria-hidden="true" /> Room service
            </span>
            <span>
              <Leaf size={18} aria-hidden="true" /> Local food options
            </span>
          </div>
          <p className="small-note">
            Menus, meal inclusions, restaurant hours, and room service can change. Please confirm
            arrangements with the hotel before your visit.
          </p>
          <a className="text-link" href="#contact">
            Enquire about dining <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
      </div>
    </section>
  );
}

const amenities: { icon: LucideIcon; title: string }[] = [
  { icon: Wifi, title: "Complimentary Wi-Fi" },
  { icon: ParkingCircle, title: "Free on-site parking" },
  { icon: Utensils, title: "On-site restaurant" },
  { icon: Coffee, title: "Breakfast options" },
  { icon: Bell, title: "Room service" },
  { icon: Clock3, title: "24-hour front desk" },
  { icon: Leaf, title: "Laundry service" },
  { icon: Trees, title: "Garden and lawn areas" },
  { icon: Building2, title: "Conference and banquet hall" },
  { icon: Gamepad2, title: "Game room" },
  { icon: Stethoscope, title: "Doctor on call" },
  { icon: Compass, title: "Travel desk support" },
];

function AmenitiesSection() {
  return (
    <section className="section amenities-section" id="amenities">
      <div className="content-wrap">
        <SectionHeading
          eyebrow="Little comforts, thoughtfully covered"
          title="Everything you need for a comfortable stay."
          description="Make yourself at home, with everyday comforts and helpful hotel services in a peaceful hillside setting."
          align="center"
        />
        <div className="amenity-grid">
          {amenities.map(({ icon: Icon, title }, index) => (
            <div className="amenity-item reveal" key={title}>
              <div className="amenity-icon">
                <Icon size={20} strokeWidth={1.55} aria-hidden="true" />
              </div>
              <span className="amenity-number">{String(index + 1).padStart(2, "0")}</span>
              <h3>{title}</h3>
            </div>
          ))}
        </div>
        <div className="extras-note">
          <span className="extras-icon">
            <Flame size={18} aria-hidden="true" />
          </span>
          <p>
            <strong>A little extra adventure?</strong> Ask about bonfire arrangements, paragliding
            assistance, and local sightseeing support. Seasonal availability and arrangements should
            be confirmed directly.
          </p>
        </div>
      </div>
    </section>
  );
}

const destinations: { icon: LucideIcon; name: string; description: string; note: string }[] = [
  {
    icon: Waves,
    name: "Bhimtal Lake",
    description:
      "Take in the quiet lake, its Kumaon hillside setting, and the calm of one of the region's best-loved destinations.",
    note: "Approx. 3.5–5 km from Bhimtal town centre / lake",
  },
  {
    icon: Landmark,
    name: "Kainchi Dham",
    description:
      "Visit the renowned spiritual ashram associated with Neem Karoli Baba and experience its peaceful pilgrimage setting.",
    note: "Local road route; contact the hotel for current travel guidance",
  },
  {
    icon: Mountain,
    name: "Mehragaon Hills",
    description:
      "Enjoy the natural hillside surroundings right around your stay, with greenery and a sense of space.",
    note: "The hills around your stay",
  },
  {
    icon: MapPin,
    name: "Bhimtal Town",
    description:
      "Explore lakeside surroundings, small markets, and the relaxed everyday atmosphere of Bhimtal.",
    note: "Approx. 3.5–5 km from the town centre",
  },
  {
    icon: Compass,
    name: "Nainital",
    description:
      "Discover the well-known mountain town, its lake, scenic viewpoints, and lively hillside streets.",
    note: "Ask the hotel for a suggested route",
  },
];

function ExperiencesSection() {
  return (
    <section className="section experiences-section" id="experiences">
      <div className="content-wrap">
        <div className="section-intro-row reveal">
          <SectionHeading
            eyebrow="Out and about"
            title="Explore the best of Bhimtal & Kainchi Dham."
            description="Follow the lakeside, find a quieter hill, or make time for a meaningful visit in the Kumaon region."
          />
          <a className="text-link intro-link" href={directions} target="_blank" rel="noreferrer">
            Find the hotel <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="destination-list">
          {destinations.map(({ icon: Icon, name, description, note }, index) => (
            <article className="destination-row reveal" key={name}>
              <span className="destination-index">0{index + 1}</span>
              <span className="destination-icon">
                <Icon size={23} strokeWidth={1.4} aria-hidden="true" />
              </span>
              <div className="destination-main">
                <h3>{name}</h3>
                <p>{description}</p>
              </div>
              <p className="destination-note">{note}</p>
              <ArrowUpRight className="destination-arrow" size={17} aria-hidden="true" />
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

const connectivity: { icon: LucideIcon; label: string; distance: string; detail: string }[] = [
  {
    icon: Waves,
    label: "Bhimtal town centre / lake",
    distance: "3.5–5 km",
    detail: "Approximate reported distance",
  },
  {
    icon: TrainFront,
    label: "Kathgodam railway station",
    distance: "22–25 km",
    detail: "Approximate reported distance",
  },
  {
    icon: Plane,
    label: "Pantnagar airport",
    distance: "38–50 km",
    detail: "Approximate reported distance",
  },
];

function LocationSection() {
  return (
    <section className="section location-section" id="location">
      <div className="content-wrap location-grid">
        <div className="location-copy reveal">
          <SectionHeading
            eyebrow="A lovely place to begin"
            title="Well connected to the beautiful Kumaon region."
            description="Set in Mehragaon Hills, Bhagtpura, the hotel offers road access between Bhimtal Lake and Kainchi Dham."
          />
          <div className="distance-list">
            {connectivity.map(({ icon: Icon, label, distance, detail }) => (
              <div className="distance-item" key={label}>
                <span className="distance-icon">
                  <Icon size={19} aria-hidden="true" />
                </span>
                <span className="distance-copy">
                  <strong>{label}</strong>
                  <span>{detail}</span>
                </span>
                <span className="distance-value">{distance}</span>
              </div>
            ))}
          </div>
          <p className="location-caveat">
            Distances are approximate reported figures; the route and actual journey may vary. A
            personal vehicle or local taxi can be helpful when exploring the hillside property and
            nearby attractions.
          </p>
        </div>
        <div className="location-photo reveal">
          <img
            src={hotelGardenSign}
            alt="Hotel Sapphire Inn and garden in its Bhimtal hillside setting"
            loading="lazy"
          />
          <div className="location-photo-overlay">
            <MapPin size={17} aria-hidden="true" />
            <span>
              MEHRAGAON HILLS
              <br />
              BHIMTAL, UTTARAKHAND
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}

function ReviewsSection() {
  return (
    <section className="review-section" id="reviews">
      <div className="content-wrap review-layout">
        <div className="review-score reveal">
          <span className="eyebrow eyebrow-light">
            <span />
            KIND WORDS, SHARED
          </span>
          <div className="score-number">
            4.5<span>/ 5</span>
          </div>
          <div className="score-stars" role="img" aria-label="4.5 out of 5 stars">
            <span aria-hidden="true">★★★★</span>
            <span className="half-star" aria-hidden="true">
              ★
            </span>
          </div>
          <p>767 Google reviews</p>
          <a className="review-link" href={directions} target="_blank" rel="noreferrer">
            Find us on Google Maps <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="review-editorial reveal">
          <span className="eyebrow eyebrow-light">
            <span />
            THE GUEST EXPERIENCE
          </span>
          <h2>Hospitality that guests remember.</h2>
          <p className="review-lede">
            Thoughtful touches and a peaceful setting make for stays worth remembering.
          </p>
          <div className="review-highlights">
            <span>Panoramic valley surroundings</span>
            <span>Attentive hotel staff</span>
            <span>Spacious parking</span>
            <span>Comfortable rooms</span>
            <span>Appreciated food experience</span>
            <span>Private balcony options</span>
          </div>
          <p className="review-transparency">
            Some guests have noted that maintenance and bathroom fixtures can vary in older deluxe
            rooms. Due to the hillside location, personal transport or local taxis may also be
            helpful.
          </p>
        </div>
      </div>
    </section>
  );
}

function GallerySection() {
  const [galleryIndex, setGalleryIndex] = useState<number | null>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const lastTriggerRef = useRef<HTMLButtonElement | null>(null);

  const galleryPhoto =
    galleryIndex === 0
      ? hotelGardenSign
      : galleryIndex === 1
        ? hotelExterior
        : galleryIndex === 2
          ? hilltopVerandah
          : galleryIndex === 3
            ? hotelBalconyRoom
            : galleryIndex === 4
              ? woodenBalconyRoom
              : galleryIndex === 5
                ? woodenCottageSuite
                : galleryIndex === 6
                  ? familySuite
                  : restaurantDiningRoom;
  const galleryAlt =
    galleryIndex === 0
      ? "Landscaped garden and Hotel Sapphire Inn sign"
      : galleryIndex === 1
        ? "Hotel Sapphire Inn exterior"
        : galleryIndex === 2
          ? "Hillside verandah with a view of the valley"
          : galleryIndex === 3
            ? "Bedroom with a large window facing the hills"
            : galleryIndex === 4
              ? "Wood-panelled bedroom opening onto a balcony"
              : galleryIndex === 5
                ? "Cottage-style suite with a wooden interior"
                : galleryIndex === 6
                  ? "Family-suite living and dining space"
                  : "The hotel restaurant dining room";

  useEffect(() => {
    if (galleryIndex === null) {
      lastTriggerRef.current?.focus();
      return;
    }

    const previouslyFocused =
      document.activeElement instanceof HTMLElement ? document.activeElement : null;
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setGalleryIndex(null);
      if (event.key === "ArrowLeft")
        setGalleryIndex((current) => (current === null ? 7 : (current + 7) % 8));
      if (event.key === "ArrowRight")
        setGalleryIndex((current) => (current === null ? 0 : (current + 1) % 8));
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = previousBodyOverflow;
      window.removeEventListener("keydown", handleKeyDown);
      if (galleryIndex === null) previouslyFocused?.focus();
    };
  }, [galleryIndex]);

  function openGallery(index: number, button: HTMLButtonElement) {
    lastTriggerRef.current = button;
    setGalleryIndex(index);
  }

  function moveGallery(direction: number) {
    setGalleryIndex((current) => (current === null ? 0 : (current + direction + 8) % 8));
  }

  return (
    <section className="section gallery-section" id="gallery">
      <div className="content-wrap">
        <div className="section-intro-row reveal">
          <SectionHeading
            eyebrow="A glimpse of your stay"
            title="A little look around."
            description="A few corners of Hotel Sapphire Inn and the hillside surroundings that make it feel like Bhimtal."
          />
          <span className="gallery-count">
            08 PHOTOGRAPHS <span>·</span> ONE MOUNTAIN STAY
          </span>
        </div>
        <div className="gallery-mosaic">
          <GalleryTile
            index={0}
            label="Hotel garden"
            className="gallery-tile gallery-tile-large"
            image={hotelGardenSign}
            alt="Hotel Sapphire Inn sign and landscaped garden"
            open={openGallery}
          />
          <GalleryTile
            index={1}
            label="The hotel"
            className="gallery-tile gallery-tile-tall"
            image={hotelExterior}
            alt="Hotel Sapphire Inn exterior in the hills"
            open={openGallery}
          />
          <GalleryTile
            index={2}
            label="Valley views"
            className="gallery-tile"
            image={hilltopVerandah}
            alt="The open verandah and valley around Bhimtal"
            open={openGallery}
          />
          <GalleryTile
            index={3}
            label="A room to unwind"
            className="gallery-tile"
            image={hotelBalconyRoom}
            alt="Bedroom with a large mountain-facing window"
            open={openGallery}
          />
          <GalleryTile
            index={4}
            label="Wood-panelled rooms"
            className="gallery-tile"
            image={woodenBalconyRoom}
            alt="A wooden bedroom with balcony access"
            open={openGallery}
          />
          <GalleryTile
            index={5}
            label="Cottage stay"
            className="gallery-tile"
            image={woodenCottageSuite}
            alt="Wood-panelled cottage-style suite in the hills"
            open={openGallery}
          />
          <GalleryTile
            index={6}
            label="Family suite"
            className="gallery-tile"
            image={familySuite}
            alt="A family suite living and dining area"
            open={openGallery}
          />
          <GalleryTile
            index={7}
            label="Dining"
            className="gallery-tile"
            image={restaurantDiningRoom}
            alt="Hotel Sapphire Inn's multi-cuisine restaurant"
            open={openGallery}
          />
        </div>
        <p className="gallery-note">
          Actual room categories, room views, layout, and seasonal surroundings may differ. Contact
          the hotel to confirm details for your stay.
        </p>
      </div>

      {galleryIndex !== null ? (
        <div className="lightbox" role="presentation" onClick={() => setGalleryIndex(null)}>
          <div
            className="lightbox-dialog"
            role="dialog"
            aria-modal="true"
            aria-label={`${galleryAlt}, photograph ${galleryIndex + 1} of 8`}
            onClick={(event) => event.stopPropagation()}
          >
            <button
              type="button"
              className="lightbox-close"
              aria-label="Close gallery"
              ref={closeButtonRef}
              onClick={() => setGalleryIndex(null)}
            >
              <X size={23} />
            </button>
            <button
              type="button"
              className="lightbox-arrow lightbox-arrow-left"
              aria-label="Previous photograph"
              onClick={() => moveGallery(-1)}
            >
              <ArrowLeft size={22} />
            </button>
            <figure className="lightbox-photo">
              <img src={galleryPhoto} alt={galleryAlt} />
              <figcaption>
                <span>{galleryAlt}</span>
                <span>{String(galleryIndex + 1).padStart(2, "0")} / 08</span>
              </figcaption>
            </figure>
            <button
              type="button"
              className="lightbox-arrow lightbox-arrow-right"
              aria-label="Next photograph"
              onClick={() => moveGallery(1)}
            >
              <ArrowRight size={22} />
            </button>
          </div>
        </div>
      ) : null}
    </section>
  );
}

function GalleryTile({
  index,
  label,
  className,
  image,
  alt,
  open,
}: {
  index: number;
  label: string;
  className: string;
  image: string;
  alt: string;
  open: (index: number, button: HTMLButtonElement) => void;
}) {
  return (
    <button
      className={`${className} reveal`}
      type="button"
      onClick={(event) => open(index, event.currentTarget)}
      aria-label={`Open ${label} photograph`}
    >
      <img src={image} alt={alt} loading="lazy" />
      <span className="gallery-tile-caption">{label}</span>
      <span className="gallery-zoom" aria-hidden="true">
        <ArrowUpRight size={19} />
      </span>
    </button>
  );
}

type BookingFieldName = keyof BookingDetails;

function BookingSection() {
  const [errors, setErrors] = useState<Partial<Record<BookingFieldName, string>>>({});
  const [confirmation, setConfirmation] = useState(false);
  const [fallbackUrl, setFallbackUrl] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setConfirmation(false);
    setFallbackUrl("");
    const formData = new FormData(event.currentTarget);
    const parsed = createBookingSchema().safeParse(Object.fromEntries(formData.entries()));

    if (!parsed.success) {
      const nextErrors: Partial<Record<BookingFieldName, string>> = {};
      for (const issue of parsed.error.issues) {
        const fieldName = issue.path[0];
        if (typeof fieldName === "string" && !(fieldName in nextErrors)) {
          nextErrors[fieldName as BookingFieldName] = issue.message;
        }
      }
      setErrors(nextErrors);
      return;
    }

    setErrors({});
    const enquiryUrl = createWhatsAppEnquiryUrl(parsed.data);
    setConfirmation(true);
    const whatsappWindow = window.open(enquiryUrl, "_blank");
    if (whatsappWindow) whatsappWindow.opener = null;
    else setFallbackUrl(enquiryUrl);
  }

  return (
    <section className="booking-section" id="booking">
      <div className="booking-watermark" aria-hidden="true">
        S
      </div>
      <div className="content-wrap booking-grid">
        <div className="booking-intro reveal">
          <span className="eyebrow eyebrow-light">
            <span />
            PLAN A LITTLE ESCAPE
          </span>
          <h2>Your mountain getaway starts here.</h2>
          <p>
            Planning a Bhimtal stay or a visit to Kainchi Dham? Share your dates and room preference
            to begin an enquiry with the hotel.
          </p>
          <div className="booking-phone">
            <span>Prefer a conversation?</span>
            <a href={telephone}>
              <Phone size={17} aria-hidden="true" />
              +91 97198 93001
            </a>
          </div>
          <div className="booking-inclusions">
            <span>
              <Check size={14} aria-hidden="true" /> Direct hotel enquiry
            </span>
            <span>
              <Check size={14} aria-hidden="true" /> No payment required here
            </span>
          </div>
        </div>
        <div className="booking-form-wrap reveal">
          <div className="booking-form-heading">
            <div>
              <span className="form-kicker">A FEW DETAILS</span>
              <h3>Tell us about your stay</h3>
            </div>
            <CalendarDays size={21} aria-hidden="true" />
          </div>
          <form className="booking-form" onSubmit={handleSubmit} noValidate>
            <div className="form-grid form-grid-two">
              <FormField name="name" label="Guest full name" error={errors.name}>
                <input
                  type="text"
                  id="booking-name"
                  name="name"
                  autoComplete="name"
                  maxLength={100}
                  aria-invalid={Boolean(errors.name)}
                  aria-describedby={errors.name ? "booking-name-error" : undefined}
                />
              </FormField>
              <FormField name="phone" label="Mobile number" error={errors.phone}>
                <input
                  type="tel"
                  id="booking-phone"
                  name="phone"
                  placeholder="+91 98765 43210"
                  autoComplete="tel"
                  maxLength={22}
                  aria-invalid={Boolean(errors.phone)}
                  aria-describedby={errors.phone ? "booking-phone-error" : undefined}
                />
              </FormField>
            </div>
            <FormField name="email" label="Email address" error={errors.email}>
              <input
                type="email"
                id="booking-email"
                name="email"
                placeholder="Optional"
                autoComplete="email"
                maxLength={254}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? "booking-email-error" : undefined}
              />
            </FormField>
            <div className="form-grid form-grid-two">
              <FormField name="checkIn" label="Check-in date" error={errors.checkIn}>
                <input
                  type="date"
                  id="booking-check-in"
                  name="checkIn"
                  aria-invalid={Boolean(errors.checkIn)}
                  aria-describedby={errors.checkIn ? "booking-checkIn-error" : undefined}
                />
              </FormField>
              <FormField name="checkOut" label="Check-out date" error={errors.checkOut}>
                <input
                  type="date"
                  id="booking-check-out"
                  name="checkOut"
                  aria-invalid={Boolean(errors.checkOut)}
                  aria-describedby={errors.checkOut ? "booking-checkOut-error" : undefined}
                />
              </FormField>
            </div>
            <div className="form-grid form-grid-two">
              <FormField name="adults" label="Adults" error={errors.adults}>
                <input
                  type="number"
                  id="booking-adults"
                  name="adults"
                  min={1}
                  max={20}
                  step={1}
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.adults)}
                  aria-describedby={errors.adults ? "booking-adults-error" : undefined}
                />
              </FormField>
              <FormField name="children" label="Children" error={errors.children}>
                <input
                  type="number"
                  id="booking-children"
                  name="children"
                  min={0}
                  max={20}
                  step={1}
                  inputMode="numeric"
                  aria-invalid={Boolean(errors.children)}
                  aria-describedby={errors.children ? "booking-children-error" : undefined}
                />
              </FormField>
            </div>
            <FormField
              name="accommodation"
              label="Preferred accommodation"
              error={errors.accommodation}
            >
              <select
                id="booking-accommodation"
                name="accommodation"
                defaultValue=""
                aria-invalid={Boolean(errors.accommodation)}
                aria-describedby={errors.accommodation ? "booking-accommodation-error" : undefined}
              >
                <option value="" disabled>
                  Choose an accommodation
                </option>
                {bookingAccommodationOptions.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
            </FormField>
            <FormField name="message" label="Anything else we should know?" error={errors.message}>
              <textarea
                id="booking-message"
                name="message"
                rows={3}
                maxLength={1000}
                placeholder="Optional"
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? "booking-message-error" : undefined}
              />
            </FormField>
            <button className="button button-ivory booking-submit" type="submit">
              Continue to WhatsApp <MessageCircle size={17} aria-hidden="true" />
            </button>
            {confirmation ? (
              <p className="form-status" role="status">
                Your enquiry is ready. Continue in WhatsApp to send it; the hotel must confirm
                availability directly.
              </p>
            ) : null}
            {fallbackUrl ? (
              <a className="form-fallback-link" href={fallbackUrl} target="_blank" rel="noreferrer">
                Open your WhatsApp message <ArrowUpRight size={15} aria-hidden="true" />
              </a>
            ) : null}
            <p className="form-privacy-note">
              This starts a WhatsApp enquiry only. It does not confirm a reservation or check room
              availability.
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

function FormField({
  name,
  label,
  error,
  children,
}: {
  name: string;
  label: string;
  error?: string;
  children: React.ReactNode;
}) {
  const errorId = `booking-${name}-error`;
  return (
    <div className="form-field">
      <label htmlFor={`booking-${name}`}>
        {label}
        {name === "email" ? <span className="optional-mark"> · optional</span> : null}
      </label>
      {children}
      {error ? (
        <span className="field-error" id={errorId} role="alert">
          {error}
        </span>
      ) : null}
    </div>
  );
}

function CheckInSection() {
  return (
    <section className="section timings-section" id="timings">
      <div className="content-wrap timings-grid">
        <div className="timings-intro reveal">
          <span className="eyebrow">
            <span />
            GOOD TO KNOW
          </span>
          <h2>Plan your arrival.</h2>
          <p>A little practical detail to make your time in the hills feel effortless.</p>
        </div>
        <div className="timing-card reveal">
          <span className="timing-icon">
            <ArrowDownRight size={19} aria-hidden="true" />
          </span>
          <span className="timing-label">CHECK-IN</span>
          <strong>
            1:00 <span>PM</span>
          </strong>
          <span className="timing-note">The start of your hillside stay</span>
        </div>
        <div className="timing-card reveal">
          <span className="timing-icon">
            <ArrowUpRight size={19} aria-hidden="true" />
          </span>
          <span className="timing-label">CHECK-OUT</span>
          <strong>
            11:00 <span>AM</span>
          </strong>
          <span className="timing-note">Some listings state 12:00 PM</span>
        </div>
        <p className="timing-caveat">
          Check-out information can differ by booking platform. Please confirm the timing that
          applies to your reservation directly with the hotel. A reported 24-hour front desk is
          available.
        </p>
      </div>
    </section>
  );
}

const faqs = [
  {
    question: "Where is Hotel Sapphire Inn located?",
    answer:
      "The hotel is in Mehragaon Hills, Bhagtpura, Bhimtal, District Nainital, Uttarakhand 263136, India.",
  },
  {
    question: "How far is the hotel from Bhimtal Lake?",
    answer:
      "Reported distances are approximately 3.5–5 km from Bhimtal town centre or lake. Actual routes and travel distances may vary.",
  },
  {
    question: "Is the hotel conveniently located for visiting Kainchi Dham?",
    answer:
      "The property has road access between Bhimtal Lake and Kainchi Dham. For current route advice, please contact the hotel directly.",
  },
  {
    question: "What room categories are available?",
    answer:
      "Reported options include Deluxe Double Bed Rooms, Executive Double Bed Rooms, Wooden Cottages, and Eeja Residency family suites. Confirm categories and current availability with the property.",
  },
  {
    question: "Does every room have a private balcony?",
    answer:
      "Not every room is guaranteed to have the same outlook or a balcony. Some rooms offer private balconies or sit-out areas; please confirm your particular room before booking.",
  },
  {
    question: "Are wooden cottages available?",
    answer:
      "Wooden cottage-style accommodation is offered. Layout, facilities, current availability, and applicable rates should be confirmed directly with the hotel.",
  },
  {
    question: "Does the hotel have an on-site restaurant?",
    answer:
      "An on-site multi-cuisine restaurant is reported, with Kumaoni and North Indian options. Please check directly for the current menu and opening hours.",
  },
  {
    question: "Is complimentary breakfast available?",
    answer:
      "Complimentary breakfast options are reported for some stays. Please check whether breakfast is included with your specific room and reservation.",
  },
  {
    question: "Does the property offer free parking?",
    answer:
      "Free on-site parking is a reported facility. Please confirm any current arrangements or seasonal restrictions with the hotel.",
  },
  {
    question: "What are the check-in and check-out timings?",
    answer:
      "The reported check-in time is 1:00 PM and check-out is commonly listed at 11:00 AM. Some booking platforms list noon check-out; confirm the timing that applies to your booking directly with the property.",
  },
  {
    question: "Is Wi-Fi available?",
    answer:
      "Complimentary Wi-Fi is a reported facility at the property. Contact the hotel to confirm current availability.",
  },
  {
    question: "How can I enquire about room availability?",
    answer:
      "Use the enquiry form to open a prefilled WhatsApp message, or call +91 97198 93001. Your stay is not confirmed until the hotel replies and confirms availability.",
  },
  {
    question: "How can I reach the hotel from Kathgodam?",
    answer:
      "Kathgodam railway station is approximately 22–25 km away by reported distance. A local taxi or personal vehicle can be helpful around the hillside property. The actual route may vary.",
  },
  {
    question: "Are family suites available?",
    answer:
      "Eeja Residency offers reported family configurations, including a two-bedroom suite for up to six guests. Confirm the layout, occupancy, and availability directly.",
  },
];

function FaqSection() {
  return (
    <section className="section faq-section" id="faq">
      <div className="content-wrap faq-grid">
        <div className="faq-intro reveal">
          <span className="eyebrow">
            <span />
            GOOD TO KNOW
          </span>
          <h2>A few things you might be wondering.</h2>
          <p>
            If your dates or travel plans are still taking shape, we're happy to help point you in
            the right direction.
          </p>
          <a className="text-link" href={telephone}>
            Call the hotel <Phone size={15} aria-hidden="true" />
          </a>
        </div>
        <div className="faq-list reveal">
          {faqs.map(({ question, answer }, index) => (
            <details className="faq-item" key={question}>
              <summary>
                <span className="faq-index">{String(index + 1).padStart(2, "0")}</span>
                <span className="faq-question">{question}</span>
                <ChevronDown size={19} aria-hidden="true" />
              </summary>
              <div className="faq-answer">
                <p>{answer}</p>
              </div>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="content-wrap">
        <div className="section-intro-row contact-heading reveal">
          <SectionHeading
            eyebrow="Find your way to us"
            title="We look forward to welcoming you."
            description="Come for the views. Stay for the warmth, fresh mountain air, and the feeling of finding your own pace in Bhimtal."
          />
          <a className="button button-dark" href="#booking">
            Start an enquiry <ArrowUpRight size={16} aria-hidden="true" />
          </a>
        </div>
        <div className="contact-grid">
          <div className="map-frame reveal">
            <iframe
              title="Map showing Hotel Sapphire Inn in Bhimtal, Uttarakhand"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3477.16855058704!2d79.54007031078525!3d29.365353650323787!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39a098120818e46b%3A0xf4658194798a81ca!2sHotel%20Sapphire%20Inn%2C%20Bhimtal%2C%20Kainchi%20dham!5e0!3m2!1sen!2sin!4v1796622344065!5m2!1sen!2sin"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              allowFullScreen
            />
            <a className="map-directions" href={directions} target="_blank" rel="noreferrer">
              Open directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
          <div className="contact-details reveal">
            <span className="contact-details-kicker">HOTEL SAPPHIRE INN</span>
            <p className="contact-address">
              <MapPin size={18} aria-hidden="true" />
              <span>
                Mehragaon Hills, Bhagtpura,
                <br />
                Bhimtal, District Nainital,
                <br />
                Uttarakhand 263136, India.
              </span>
            </p>
            <div className="contact-primary">
              <span>CALL OUR TEAM</span>
              <a href={telephone}>+91 97198 93001</a>
            </div>
            <div className="contact-extra">
              <span>ADDITIONAL NUMBERS</span>
              <a href="tel:+918191900102">+91 81919 00102</a>
              <a href="tel:+919810444169">+91 98104 44169</a>
              <a href="tel:+919557717341">+91 95577 17341</a>
            </div>
            <div className="contact-buttons">
              <a className="button button-dark" href={telephone}>
                <Phone size={15} aria-hidden="true" />
                Call now
              </a>
              <a
                className="button button-light-outline"
                href={whatsapp}
                target="_blank"
                rel="noreferrer"
              >
                <MessageCircle size={15} aria-hidden="true" />
                WhatsApp enquiry
              </a>
            </div>
            <a
              className="contact-directions-link"
              href={directions}
              target="_blank"
              rel="noreferrer"
            >
              Get directions <ArrowUpRight size={15} aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

function HotelFooter() {
  const quickLinks = [
    { label: "Home", id: "home" },
    { label: "About", id: "about" },
    { label: "Rooms", id: "rooms" },
    { label: "Cottages", id: "cottages" },
    { label: "Dining", id: "dining" },
    { label: "Amenities", id: "amenities" },
    { label: "Experiences", id: "experiences" },
    { label: "Gallery", id: "gallery" },
    { label: "Contact", id: "contact" },
  ];

  return (
    <footer className="site-footer">
      <div className="content-wrap">
        <div className="footer-main">
          <div className="footer-brand">
            <a href="#home" className="footer-logo">
              <span className="brand-monogram" aria-hidden="true">
                S
              </span>
              <span>Hotel Sapphire Inn</span>
            </a>
            <p>
              Peaceful hillside hospitality, panoramic Kumaon valley surroundings, and a memorable
              mountain stay in Bhimtal, Uttarakhand.
            </p>
            <a className="footer-call" href={telephone}>
              <Phone size={15} aria-hidden="true" />
              +91 97198 93001
            </a>
          </div>
          <div className="footer-links">
            <span className="footer-heading">EXPLORE</span>
            {quickLinks.map((link) => (
              <a href={`#${link.id}`} key={link.id}>
                {link.label}
                <ArrowUpRight size={12} aria-hidden="true" />
              </a>
            ))}
          </div>
          <div className="footer-address">
            <span className="footer-heading">COME FIND US</span>
            <p>
              Hotel Sapphire Inn
              <br />
              Mehragaon Hills, Bhagtpura
              <br />
              Bhimtal, District Nainital
              <br />
              Uttarakhand 263136, India
            </p>
            <a className="footer-map-link" href={directions} target="_blank" rel="noreferrer">
              Get directions <ArrowUpRight size={14} aria-hidden="true" />
            </a>
            <div className="footer-cta">
              <a className="button button-ivory" href="#booking">
                Book your stay <ArrowUpRight size={15} aria-hidden="true" />
              </a>
              <a className="footer-call-small" href={telephone}>
                Call now <Phone size={14} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 Hotel Sapphire Inn. All rights reserved.</span>
          <a href="#home">
            A HILLSIDE RETREAT IN BHIMTAL <ArrowUpRight size={12} aria-hidden="true" />
          </a>
        </div>
      </div>
    </footer>
  );
}

function FloatingContactButtons() {
  return (
    <div className="floating-contact" aria-label="Quick contact">
      <a
        className="floating-contact-button floating-call"
        href={telephone}
        aria-label="Call Hotel Sapphire Inn"
        title="Call the hotel"
      >
        <Phone size={18} aria-hidden="true" />
      </a>
      <a
        className="floating-contact-button floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="WhatsApp Hotel Sapphire Inn"
        title="WhatsApp the hotel"
      >
        <MessageCircle size={18} aria-hidden="true" />
      </a>
    </div>
  );
}
