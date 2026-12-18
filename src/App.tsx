import { useState } from 'react';
import {
  ArrowRight,
  Menu,
  X,
  MapPin,
  CalendarDays,
  Users,
  Compass,
  ShieldCheck,
  Leaf,
  Mail,
  Phone,
  MessageCircle,
  Send,
  Bot,
} from 'lucide-react';
const wa = 'https://wa.me/254745931715?text=';
const trips = [
  {
    title: '3 Days Masai Mara Safari',
    place: 'Kenya · Masai Mara',
    days: '3 Days',
    image:
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Amboseli & Kilimanjaro',
    place: 'Kenya · Amboseli',
    days: '4 Days',
    image:
      'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1000&q=85',
  },
  {
    title: 'Serengeti Wildlife Journey',
    place: 'Tanzania · Serengeti',
    days: '5 Days',
    image:
      'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1000&q=85',
  },
];
const destinationSpots = [
  {
    name: 'Mount Kenya',
    detail: 'Mountain scenery, forest trails and high-altitude adventures.',
    image: 'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1454496522488-7a8e488e8606?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Kisumu',
    detail: 'Lake Victoria, lakeside culture and relaxed western Kenya escapes.',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Naivasha',
    detail: 'Lake Naivasha, boat rides and wildlife around the Rift Valley.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Nakuru',
    detail: 'Lake Nakuru landscapes, birdlife and nearby wildlife experiences.',
    image: 'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Mombasa',
    detail: 'Indian Ocean beaches, Swahili heritage and coastal experiences.',
    image: 'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1500375592092-40eb2168fd21?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Mount Kilimanjaro',
    detail: 'Africa’s highest peak and the dramatic landscapes of northern Tanzania.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1464278533981-50106e6176b1?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Samburu',
    detail: 'Explore northern Kenya’s rugged landscapes and distinctive wildlife.',
    image: 'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Ngorongoro Crater',
    detail: 'A remarkable volcanic caldera with sweeping views and rich wildlife.',
    image: 'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Tarangire',
    detail: 'Discover baobab-dotted landscapes and large elephant herds in Tanzania.',
    image: 'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Nairobi National Park',
    detail: 'See wildlife with the Nairobi skyline on the horizon.',
    image: 'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1472396961693-142e6e269027?auto=format&fit=crop&w=900&q=85',
    ],
  },
  {
    name: 'Great Rift Valley',
    detail: 'Take in dramatic escarpments, lakes and scenic viewpoints.',
    image: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
    images: [
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1470770841072-f978cf4d019e?auto=format&fit=crop&w=900&q=85',
      'https://images.unsplash.com/photo-1501785888041-af3ef285b470?auto=format&fit=crop&w=900&q=85',
    ],
  },
];
const gallery = [
  [
    'Life on the Masai Mara',
    'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Elephants under Kilimanjaro',
    'https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Golden hour in the wild',
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'The great plains',
    'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'A close encounter',
    'https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Into the wilderness',
    'https://images.unsplash.com/photo-1523805009345-7448845a9e53?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Ngorongoro landscapes',
    'https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Samburu wilderness',
    'https://images.unsplash.com/photo-1511497584788-876760111969?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Tarangire plains',
    'https://images.unsplash.com/photo-1534177616072-ef7dc120449d?auto=format&fit=crop&w=900&q=85',
  ],
  [
    'Rift Valley scenery',
    'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=900&q=85',
  ],
];
export default function App() {
  const [open, setOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatLoading, setChatLoading] = useState(false);
  const [chatError, setChatError] = useState('');
  const [chatMessages, setChatMessages] = useState([
    { role: 'assistant', content: 'Hello. I am Eliakim AI Assistant. Ask me about safari packages, destinations, travel planning or bookings.' },
  ]);
  const [form, setForm] = useState({
    name: '',
    email: '',
    phone: '',
    date: '',
    destination: 'Kenya Safari',
    message: '',
  });
  const nav = [
    ['Home', '#home'],
    ['About Us', '#about'],
    ['Safaris', '#packages'],
    ['Posters', '#posters'],
    ['Kenya', '#kenya'],
    ['Tanzania', '#tanzania'],
    ['Day Trips', '#day-trips'],
    ['Gallery', '#gallery'],
    ['Contact', '#contact'],
  ];
  function sendChat(e: React.FormEvent) {
    e.preventDefault();
    const question = chatInput.trim();
    if (!question || chatLoading) return;
    const nextMessages = [...chatMessages, { role: 'user', content: question }];
    setChatMessages(nextMessages);
    setChatInput('');
    setChatLoading(true);
    setChatError('');
    const q = question.toLowerCase();
    let reply = 'I can help with safari destinations and planning. Please share your preferred destination, travel dates, number of travellers and budget. For a confirmed quote, contact our team on WhatsApp at 0745931715 or email luxurysafari@gmail.com.';
    if (q.includes('price') || q.includes('cost') || q.includes('quote') || q.includes('budget')) {
      reply = 'Safari prices depend on your travel dates, number of travellers, accommodation and itinerary. Please share those details so our team can prepare a quote. Contact luxurysafari@gmail.com or WhatsApp 0745931715.';
    } else if (q.includes('mara')) {
      reply = 'Our 3 Days Masai Mara Safari explores Kenya’s famous wildlife reserve. Share your travel dates and number of travellers for an itinerary and quote.';
    } else if (q.includes('amboseli') || q.includes('kilimanjaro')) {
      reply = 'Our 4 Days Amboseli & Kilimanjaro experience features elephants, open plains and views of Mount Kilimanjaro. Share your dates and group size for a quote.';
    } else if (q.includes('serengeti') || q.includes('tanzania')) {
      reply = 'Our 5 Days Serengeti Wildlife Journey explores Tanzania’s open plains and wildlife. Share your travel dates and group size for a quote.';
    } else if (q.includes('book') || q.includes('booking') || q.includes('reserve')) {
      reply = 'To make a booking enquiry, use the website enquiry form or contact us by WhatsApp at 0745931715 or email luxurysafari@gmail.com. A booking is not confirmed until our team responds.';
    } else if (q.includes('contact') || q.includes('phone') || q.includes('email') || q.includes('whatsapp')) {
      reply = 'Contact Eliakim Luxury Safari on 0745931715, WhatsApp https://wa.me/254745931715, or email luxurysafari@gmail.com.';
    } else if (q.includes('naivasha') || q.includes('nakuru') || q.includes('mombasa') || q.includes('kisumu') || q.includes('mount kenya')) {
      reply = 'We can help plan trips to destinations including Naivasha, Nakuru, Mombasa, Kisumu and Mount Kenya. Share your dates, group size and preferred activities for a tailored enquiry.';
    }
    setChatMessages([...nextMessages, { role: 'assistant', content: reply }]);
    setChatLoading(false);
  }

  function submit(e: React.FormEvent) {
    e.preventDefault();
    const body =
      'Safari enquiry\nName: ' +
      form.name +
      '\nEmail: ' +
      form.email +
      '\nPhone: ' +
      form.phone +
      '\nTravel date: ' +
      form.date +
      '\nDestination: ' +
      form.destination +
      '\nMessage: ' +
      form.message;
    window.location.href =
      'mailto:luxurysafari@gmail.com?subject=' +
      encodeURIComponent('Safari booking enquiry') +
      '&body=' +
      encodeURIComponent(body);
  }
  return (
    <div>
      <div className="topline">
        <span>Crafting unforgettable East African journeys</span>
        <span>Call us: 0745931715</span>
      </div>
      <header className="header">
        <a className="brand" href="#home">
          <span className="brand-mark">E</span>
          <span>
            <b>ELIAKIM</b>
            <small>LUXURY SAFARI</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>
        <nav className={open ? 'nav open' : 'nav'}>
          {nav.map(([n, h]) => (
            <a key={n} href={h} onClick={() => setOpen(false)}>
              {n}
            </a>
          ))}
        </nav>
        <a className="gold-btn header-cta" href="#booking">
          Book / Enquire <ArrowRight size={15} />
        </a>
      </header>
      <main>
        <section className="hero" id="home">
          <div className="hero-shade"></div>
          <div className="hero-content">
            <span className="eyebrow">
              <span></span> PRIVATE EAST AFRICAN SAFARIS
            </span>
            <h1>
              Experience Unforgettable
              <br />
              <em>East African Safaris</em>
            </h1>
            <p>
              Discover the magic of Masai Mara, Serengeti, Amboseli, and
              Ngorongoro Crater with journeys made for meaningful moments and
              remarkable wildlife encounters.
            </p>
            <div className="hero-actions">
              <a className="gold-btn" href="#packages">
                Explore Safaris <ArrowRight size={16} />
              </a>
              <a
                className="outline-btn"
                href={
                  wa +
                  encodeURIComponent(
                    'Hello, I would like to enquire about a safari.'
                  )
                }
              >
                Chat on WhatsApp
              </a>
            </div>
          </div>
          <div className="hero-note">
            <span>01 / 03</span>
            <span>KENYA · TANZANIA · BEYOND</span>
          </div>
        </section>
        <section className="search-wrap">
          <div className="search-panel">
            <label>
              <span>
                <MapPin /> Destination
              </span>
              <select>
                <option>Any Destination</option>
                <option>Kenya Safari</option>
                <option>Tanzania Safari</option>
                <option>Kenya & Tanzania</option>
              </select>
            </label>
            <label>
              <span>
                <CalendarDays /> Duration
              </span>
              <select>
                <option>Any Duration</option>
                <option>1 to 3 Days</option>
                <option>4 to 7 Days</option>
                <option>8 to 14 Days</option>
              </select>
            </label>
            <label>
              <span>
                <Users /> Travellers
              </span>
              <select>
                <option>2 Travellers</option>
                <option>1 Traveller</option>
                <option>3 Travellers</option>
                <option>4 Travellers</option>
                <option>5+ Travellers</option>
              </select>
            </label>
            <a className="gold-btn search-btn" href="#packages">
              Find a Safari <ArrowRight size={16} />
            </a>
          </div>
        </section>
        <section className="intro section" id="about">
          <div className="section-kicker">WELCOME TO ELIAKIM LUXURY SAFARI</div>
          <div className="intro-grid">
            <div>
              <h2>
                Creating Lifetime
                <br />
                <em>African Memories</em>
              </h2>
            </div>
            <div className="intro-copy">
              <p>
                We design thoughtful safari experiences across Kenya and
                Tanzania, connecting you with extraordinary landscapes, wildlife
                and people. From a first-time game drive to a private
                multi-country expedition, every journey is planned around you.
              </p>
              <a className="text-link" href="#contact">
                Discover our story <ArrowRight size={16} />
              </a>
            </div>
          </div>
          <div className="value-row">
            <div>
              <Compass />
              <b>Journeys made personal</b>
              <span>Itineraries shaped around your interests.</span>
            </div>
            <div>
              <ShieldCheck />
              <b>Trusted local knowledge</b>
              <span>Local insight from planning to return.</span>
            </div>
            <div>
              <Leaf />
              <b>Thoughtful travel</b>
              <span>Respect for nature and local communities.</span>
            </div>
          </div>
        </section>
        <section className="dark-section section" id="packages">
          <div className="section-kicker light">CURATED SAFARI EXPERIENCES</div>
          <div className="section-heading">
            <div>
              <h2>
                Find Your Next
                <br />
                <em>Wild Adventure</em>
              </h2>
            </div>
            <p>
              Explore memorable destinations in East Africa. Each itinerary can
              be tailored to your travel dates, pace and budget.
            </p>
          </div>
          <div className="trip-grid">
            {trips.map(t => (
              <article className="trip-card" key={t.title}>
                <div className="trip-image">
                  <img src={t.image} alt={t.title} />
                  <span>{t.days}</span>
                </div>
                <div className="trip-info">
                  <small>{t.place}</small>
                  <h3>{t.title}</h3>
                  <div className="trip-bottom">
                    <b>Request a quote</b>
                    <a href="#booking" aria-label={'Enquire about ' + t.title}>
                      <ArrowRight />
                    </a>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </section>
        <section className="poster-section section" id="posters">
          <div className="section-kicker">TRAVEL INSPIRATION</div>
          <div className="section-heading">
            <h2>Explore Our <em>Safari Posters</em></h2>
            <p>Discover a few of our signature East African journeys. Contact our team to tailor a trip around your dates and interests.</p>
          </div>
          <div className="poster-grid">
            <article className="safari-poster mara-poster">
              <img src="https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&w=1100&q=90" alt="Wildlife across the Masai Mara plains" />
              <div className="poster-shade"></div>
              <div className="poster-copy"><span>KENYA · WILDLIFE SAFARI</span><h3>The Wild Calls.<br /><em>Answer It.</em></h3><p>Discover the legendary Masai Mara.</p><a href="#booking">Plan your safari <ArrowRight size={15} /></a></div>
              <b className="poster-stamp">ELIAKIM<br />LUXURY SAFARI</b>
            </article>
            <article className="safari-poster amboseli-poster">
              <img src="https://images.unsplash.com/photo-1557050543-4d5f4e07ef46?auto=format&fit=crop&w=1100&q=90" alt="Elephants in the Amboseli landscape" />
              <div className="poster-shade"></div>
              <div className="poster-copy"><span>KENYA · AMBOSELI</span><h3>Closer to<br /><em>Nature.</em></h3><p>Elephants, open plains and Kilimanjaro views.</p><a href="#booking">Enquire today <ArrowRight size={15} /></a></div>
              <b className="poster-stamp">ELIAKIM<br />LUXURY SAFARI</b>
            </article>
            <article className="safari-poster serengeti-poster">
              <img src="https://images.unsplash.com/photo-1549366021-9f761d450615?auto=format&fit=crop&w=1100&q=90" alt="Serengeti wildlife and savannah" />
              <div className="poster-shade"></div>
              <div className="poster-copy"><span>TANZANIA · SERENGETI</span><h3>Find Your<br /><em>Wild.</em></h3><p>Experience the wide-open Serengeti.</p><a href="#booking">Start planning <ArrowRight size={15} /></a></div>
              <b className="poster-stamp">ELIAKIM<br />LUXURY SAFARI</b>
            </article>
          </div>
        </section>
        <section className="destinations section" id="kenya">
          <div className="section-kicker">EXPLORE EAST AFRICA</div>
          <h2>
            Two Countries. <em>Endless Discovery.</em>
          </h2>
          <div className="destination-grid">
            <a className="destination-card kenya" href="#booking">
              <span>01 / KENYA</span>
              <h3>Kenya Safaris</h3>
              <p>Masai Mara, Amboseli, Samburu and the Great Rift Valley.</p>
              <b>
                Explore Kenya <ArrowRight size={16} />
              </b>
            </a>
            <a
              className="destination-card tanzania"
              id="tanzania"
              href="#booking"
            >
              <span>02 / TANZANIA</span>
              <h3>Tanzania & Combined Safaris</h3>
              <p>Serengeti, Ngorongoro, Tarangire and beyond.</p>
              <b>
                Explore Tanzania <ArrowRight size={16} />
              </b>
            </a>
          </div>
        </section>
        <section className="places-section section" id="places">
          <div className="section-kicker">MORE PLACES TO DISCOVER</div>
          <div className="section-heading">
            <h2>Explore More <em>Destinations</em></h2>
            <p>From mountain landscapes and freshwater lakes to the Indian Ocean coast, discover more of East Africa with Eliakim Luxury Safari.</p>
          </div>
          <div className="places-grid">
            {destinationSpots.map((place, index) => (
              <a className="place-card" href="#booking" key={place.name}>
                <div className="place-photo-strip">
                  {(place.images || [place.image]).map((photo, photoIndex) => (
                    <img src={photo} alt={`${place.name} view ${photoIndex + 1}`} key={`${place.name}-${photoIndex}`} loading="lazy" />
                  ))}
                </div>
                <div className="place-overlay">
                  <span>0{index + 1} / DESTINATION</span>
                  <h3>{place.name}</h3>
                  <p>{place.detail}</p>
                  <b>Plan this trip <ArrowRight size={15} /></b>
                </div>
              </a>
            ))}
          </div>
        </section>
        <section className="day-section section" id="day-trips">
          <div className="day-copy">
            <div className="section-kicker">SHORT ON TIME?</div>
            <h2>Make a Day Count.</h2>
            <p>
              Discover Nairobi and its surroundings with carefully planned day
              trips, wildlife experiences and cultural visits.
            </p>
            <a className="text-link" href="#booking">
              Plan a day trip <ArrowRight size={16} />
            </a>
          </div>
          <img
            src="https://images.unsplash.com/photo-1516026672322-bc52d61a55d5?auto=format&fit=crop&w=1200&q=85"
            alt="African wildlife landscape"
          />
        </section>
        <section className="gallery-section section" id="gallery">
          <div className="section-kicker">MOMENTS IN THE WILD</div>
          <div className="section-heading">
            <h2>
              Our Photo <em>Gallery</em>
            </h2>
            <p>
              A glimpse of the landscapes, wildlife and unforgettable moments
              that make East Africa extraordinary.
            </p>
          </div>
          <div className="gallery-grid">
            {gallery.map(([label, img]) => (
              <figure key={label}>
                <img src={img} alt={label} />
                <figcaption>{label}</figcaption>
              </figure>
            ))}
          </div>
        </section>
        <section className="booking-section section" id="booking">
          <div className="booking-banner">
            <div className="section-kicker light">YOUR JOURNEY STARTS HERE</div>
            <h2>Book / Enquire Now</h2>
            <p>
              Tell us a little about the safari you have in mind. Our team can
              help shape the details.
            </p>
          </div>
          <form className="booking-form" onSubmit={submit}>
            <h3>Safari Booking & Reservation Inquiry</h3>
            <p>Complete the form and we will receive your enquiry by email.</p>
            <div className="form-grid">
              {[
                ['Full name', 'name', 'text'],
                ['Email address', 'email', 'email'],
                ['Phone number', 'phone', 'tel'],
                ['Preferred travel date', 'date', 'date'],
                ['Destination', 'destination', 'text'],
              ].map(([label, key, type]) => (
                <label key={key}>
                  {label}
                  <input
                    required={key === 'name' || key === 'email'}
                    type={type}
                    value={(form as any)[key]}
                    onChange={e => setForm({ ...form, [key]: e.target.value })}
                  />
                </label>
              ))}
              <label className="wide">
                Tell us about your trip
                <textarea
                  rows={4}
                  value={form.message}
                  onChange={e => setForm({ ...form, message: e.target.value })}
                />
              </label>
            </div>
            <button className="gold-btn submit-btn">
              Send Enquiry <ArrowRight size={16} />
            </button>
            <small className="form-note">
              Your email application will open with the enquiry details
              addressed to luxurysafari@gmail.com.
            </small>
          </form>
        </section>
        <section className="contact-strip section" id="contact">
          <div>
            <div className="section-kicker light">LET'S PLAN YOUR SAFARI</div>
            <h2>
              Your African Journey
              <br />
              <em>Begins Here.</em>
            </h2>
          </div>
          <div className="contact-details">
            <p>
              <Phone /> 0745931715
            </p>
            <p>
              <Mail /> luxurysafari@gmail.com
            </p>
            <a
              className="gold-btn"
              href={
                wa + encodeURIComponent('Hello, I would like to plan a safari.')
              }
            >
              Contact us on WhatsApp <ArrowRight size={16} />
            </a>
          </div>
        </section>
      </main>
      <footer>
        <span className="footer-brand">ELIAKIM LUXURY SAFARI</span>
        <span>
          © {new Date().getFullYear()} Eliakim Luxury Safari. All rights
          reserved.
        </span>
        <span>Kenya · Tanzania · East Africa</span>
      </footer>
      <section className={chatOpen ? 'ai-chat-panel is-open' : 'ai-chat-panel'} aria-label="Eliakim AI Assistant">
        <div className="ai-chat-heading">
          <div className="ai-avatar"><Bot size={19} /></div>
          <div><b>Eliakim AI Assistant</b><small>Safari planning support</small></div>
          <button type="button" className="ai-close" onClick={() => setChatOpen(false)} aria-label="Close assistant">×</button>
        </div>
        <div className="ai-chat-messages" aria-live="polite">
          {chatMessages.map((message, index) => (
            <div key={index} className={message.role === 'user' ? 'ai-message user-message' : 'ai-message'}>{message.content}</div>
          ))}
          {chatLoading && <div className="ai-message">Thinking...</div>}
          {chatError && <div className="ai-chat-error">{chatError}</div>}
        </div>
        <form className="ai-chat-form" onSubmit={sendChat}>
          <input value={chatInput} onChange={e => setChatInput(e.target.value)} placeholder="Ask about a safari..." aria-label="Message Eliakim AI Assistant" maxLength={1200} />
          <button type="submit" disabled={!chatInput.trim() || chatLoading} aria-label="Send message"><Send size={17} /></button>
        </form>
        <a className="ai-whatsapp-link" href={wa + encodeURIComponent('Hello, I need help planning a safari.')}>Prefer WhatsApp? Chat with our team</a>
      </section>
      <button type="button" className="ai-chat-launcher" onClick={() => setChatOpen(!chatOpen)} aria-label="Open Eliakim AI Assistant">
        <MessageCircle size={21} /><span>Ask Eliakim AI</span>
      </button>
      <a
        className="whatsapp-float"
        href={
          wa +
          encodeURIComponent('Hello, I would like to enquire about a safari.')
        }
        aria-label="WhatsApp"
      >
        <svg viewBox="0 0 32 32" width="29" height="29" aria-hidden="true">
          <path fill="currentColor" d="M16 3.2A12.5 12.5 0 0 0 5.2 22l-1.7 6.1 6.3-1.6A12.5 12.5 0 1 0 16 3.2Zm0 22.7c-2 0-3.9-.5-5.6-1.6l-.4-.2-3.7 1 .9-3.6-.2-.4A10.2 10.2 0 1 1 16 25.9Zm5.6-7.6c-.3-.2-1.8-.9-2.1-1s-.5-.2-.7.2-.8 1-1 1.2-.4.2-.7.1a8.4 8.4 0 0 1-2.5-1.5 9.3 9.3 0 0 1-1.7-2.1c-.2-.3 0-.5.2-.7l.5-.6.3-.5c.1-.2 0-.4 0-.6l-1-2.3c-.2-.6-.5-.5-.7-.5h-.6c-.2 0-.6.1-.9.4s-1.2 1.2-1.2 2.8 1.2 3.2 1.4 3.4a11.4 11.4 0 0 0 4.4 3.9c.6.3 1.1.5 1.5.6.6.2 1.2.2 1.7.1.5-.1 1.8-.7 2-1.4.3-.7.3-1.3.2-1.4s-.3-.2-.5-.3Z"/>
        </svg>
      </a>
    </div>
  );
}
