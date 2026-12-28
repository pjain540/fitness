export type Region = "All" | "North" | "West" | "South" | "East";

export interface Branch {
  id: string;
  code: string;
  city: string;
  neighborhood: string;
  region: Exclude<Region, "All">;
  address: string;
  timings: string;
  phone: string;
  email: string;
  sqft: string;
  liveCount: number;
  capacity: number;
  monthlyPrice: number;
  image: string;
  zones: string[];
  highlight: string;
  // Projected coordinates on viewBox "0 0 400 440"
  mapX: number;
  mapY: number;
}

export interface GymProgram {
  id: string;
  name: string;
  tag: string;
  subtitle: string;
  description: string;
  duration: string;
  intensity: "Moderate" | "High" | "Peak";
  image: string;
  highlights: string[];
}

export interface Trainer {
  id: string;
  name: string;
  role: string;
  branchCity: string;
  specialty: string;
  credentials: string;
  quote: string;
}

export interface Testimonial {
  id: string;
  name: string;
  city: string;
  branchCode: string;
  membership: string;
  resultBadge: string;
  rating: number;
  quote: string;
}

export interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

export const BRANCHES: Branch[] = [
  {
    id: "mumbai-bandra",
    code: "MUM-01",
    city: "Mumbai",
    neighborhood: "Bandra West",
    region: "West",
    address: "Level 3, Pali Hill Arcade, 16th Road, Bandra West, Mumbai 400050",
    timings: "05:30 – 23:00 IST",
    phone: "+91 22 4890 1101",
    email: "mumbai@ironcoregym.in",
    sqft: "14,500 sq ft",
    liveCount: 44,
    capacity: 90,
    monthlyPrice: 4999,
    image: "/images/hero-mumbai.jpg",
    zones: [
      "Olympic Lifting Platforms",
      "Free Weights & Hammer Strength",
      "Turf & Sled Track",
      "Steam, Ice Bath & Locker Lounge",
    ],
    highlight: "Flagship Bandra gym with competition racks, skyline cardio deck, and contrast recovery.",
    // Projected coordinates on @svg-maps/india viewBox "0 0 612 696"
    mapX: 98,
    mapY: 428,
  },
  {
    id: "bengaluru-indiranagar",
    code: "BLR-01",
    city: "Bengaluru",
    neighborhood: "Indiranagar",
    region: "South",
    address: "742, 100 Feet Road, HAL 2nd Stage, Indiranagar, Bengaluru 560038",
    timings: "05:00 – 23:00 IST",
    phone: "+91 80 4123 7702",
    email: "bengaluru@ironcoregym.in",
    sqft: "13,200 sq ft",
    liveCount: 51,
    capacity: 85,
    monthlyPrice: 4499,
    image: "/images/studio-bengaluru.jpg",
    zones: [
      "Hypertrophy Machine Floor",
      "Functional HIIT Rig",
      "InBody & Mobility Studio",
      "Sauna & Cold Plunge",
    ],
    highlight: "Three-level Indiranagar gym built for strength athletes, runners, and tech professionals.",
    mapX: 196,
    mapY: 565,
  },
  {
    id: "delhi-hauzkhas",
    code: "DEL-01",
    city: "New Delhi",
    neighborhood: "Hauz Khas",
    region: "North",
    address: "A-18, Deer Park Enclave, Hauz Khas, New Delhi 110016",
    timings: "05:30 – 22:30 IST",
    phone: "+91 11 4602 8803",
    email: "delhi@ironcoregym.in",
    sqft: "12,800 sq ft",
    liveCount: 38,
    capacity: 80,
    monthlyPrice: 4499,
    image: "/images/mudgar-training.jpg",
    zones: [
      "Powerlifting & Squat Bay",
      "Kettlebell & Functional Zone",
      "35m Sled & Prowler Lane",
      "Steam & Recovery Suite",
    ],
    highlight: "South Delhi's premier strength gym featuring calibrated plates and dedicated deadlift platforms.",
    mapX: 187,
    mapY: 210,
  },
  {
    id: "kolkata-parkstreet",
    code: "CCU-01",
    city: "Kolkata",
    neighborhood: "Park Street",
    region: "East",
    address: "42, Park Street, Mullick Bazar, Kolkata 700016",
    timings: "05:30 – 22:30 IST",
    phone: "+91 33 4012 7704",
    email: "kolkata@ironcoregym.in",
    sqft: "11,200 sq ft",
    liveCount: 31,
    capacity: 75,
    monthlyPrice: 3799,
    image: "/images/hero-mumbai.jpg",
    zones: [
      "Heavy Dumbbell & Cable Floor",
      "Cardio & Rowing Theater",
      "Group HIIT Studio",
      "Protein Bar & Steam Room",
    ],
    highlight: "Central Kolkata's spacious iron gym with imported plate-loaded machines and certified trainers.",
    mapX: 432,
    mapY: 365,
  },
  {
    id: "hyderabad-jubileehills",
    code: "HYD-01",
    city: "Hyderabad",
    neighborhood: "Jubilee Hills",
    region: "South",
    address: "Plot 409, Road No. 36, Jubilee Hills, Hyderabad 500033",
    timings: "05:30 – 22:30 IST",
    phone: "+91 40 4852 9905",
    email: "hyderabad@ironcoregym.in",
    sqft: "12,000 sq ft",
    liveCount: 33,
    capacity: 80,
    monthlyPrice: 4199,
    image: "/images/studio-bengaluru.jpg",
    zones: [
      "Calisthenics & Rig Zone",
      "Olympic Barbell Floor",
      "Infrared Sauna Pods",
      "Personal Training Lounge",
    ],
    highlight: "Double-height Jubilee Hills gym combining heavy free weights, turf conditioning, and recovery.",
    mapX: 218,
    mapY: 465,
  },
  {
    id: "pune-koregaonpark",
    code: "PNQ-01",
    city: "Pune",
    neighborhood: "Koregaon Park",
    region: "West",
    address: "Bungalow 11, Lane 7, Koregaon Park, Pune 411001",
    timings: "05:30 – 22:00 IST",
    phone: "+91 20 4120 5506",
    email: "pune@ironcoregym.in",
    sqft: "10,400 sq ft",
    liveCount: 29,
    capacity: 65,
    monthlyPrice: 3699,
    image: "/images/mudgar-training.jpg",
    zones: [
      "Open-Air Turf & Rig",
      "Free Weights & Squat Racks",
      "Mobility & Stretching Deck",
      "Outdoor Cold Plunge",
    ],
    highlight: "Indoor-outdoor Koregaon Park gym with shaded turf lanes and full powerlifting racks.",
    mapX: 120,
    mapY: 442,
  },
  {
    id: "chennai-alwarpet",
    code: "MAA-01",
    city: "Chennai",
    neighborhood: "Alwarpet",
    region: "South",
    address: "24, Boat Club Road, Alwarpet, Chennai 600028",
    timings: "05:30 – 22:00 IST",
    phone: "+91 44 4318 6607",
    email: "chennai@ironcoregym.in",
    sqft: "10,800 sq ft",
    liveCount: 26,
    capacity: 70,
    monthlyPrice: 3999,
    image: "/images/studio-bengaluru.jpg",
    zones: [
      "Strength & Hypertrophy Bay",
      "Athletic Conditioning Turf",
      "Cardio & Concept2 Rowers",
      "Cryo & Recovery Room",
    ],
    highlight: "Quiet, climate-controlled Alwarpet gym equipped with Eleiko racks and biomechanics coaching.",
    mapX: 250,
    mapY: 562,
  },
  {
    id: "jaipur-cscheme",
    code: "JAI-01",
    city: "Jaipur",
    neighborhood: "C-Scheme",
    region: "North",
    address: "S-9, Ashok Marg, C-Scheme, Jaipur 302001",
    timings: "05:30 – 22:00 IST",
    phone: "+91 141 409 4408",
    email: "jaipur@ironcoregym.in",
    sqft: "9,800 sq ft",
    liveCount: 24,
    capacity: 65,
    monthlyPrice: 3299,
    image: "/images/mudgar-training.jpg",
    zones: [
      "Main Iron & Dumbbell Hall",
      "Functional & Kettlebell Zone",
      "Rooftop Conditioning Deck",
      "Shake & Recovery Bar",
    ],
    highlight: "Jaipur's flagship strength and conditioning gym with personal training and rooftop turf.",
    mapX: 162,
    mapY: 252,
  },
];

export const GYM_PROGRAMS: GymProgram[] = [
  {
    id: "strength-hypertrophy",
    name: "Strength & Hypertrophy",
    tag: "BARBELL & MACHINES",
    subtitle: "Progressive Overload & Muscle Building",
    description:
      "Calibrated Olympic barbells, dumbbells up to 60 kg, and biomechanically dialed plate-loaded machines for structured muscle and strength progression.",
    duration: "60 MIN",
    intensity: "High",
    image: "/images/hero-mumbai.jpg",
    highlights: ["Squat / Bench / Deadlift", "Plate-Loaded Machines", "1-on-1 Form Checks"],
  },
  {
    id: "functional-hiit",
    name: "Functional & Turf HIIT",
    tag: "ATHLETIC CONDITIONING",
    subtitle: "Sleds, Kettlebells, Battle Ropes & Ergs",
    description:
      "High-energy coach-led circuits across 35-meter turf lanes, SkiErgs, Concept2 rowers, and kettlebells designed for fat loss and stamina.",
    duration: "45 MIN",
    intensity: "Peak",
    image: "/images/mudgar-training.jpg",
    highlights: ["35m Prowler Sleds", "Heart-Rate Zone Tracking", "Small-Group Coaching"],
  },
  {
    id: "personal-training",
    name: "1-on-1 Personal Training",
    tag: "CUSTOM TRANSFORMATION",
    subtitle: "Tailored Workouts, Macros & InBody Scans",
    description:
      "Dedicated certified trainers build your weekly split, track body composition every 30 days, and dial in sustainable Indian-diet nutrition.",
    duration: "60 MIN",
    intensity: "High",
    image: "/images/studio-bengaluru.jpg",
    highlights: ["Monthly InBody Scan", "Indian Diet Macro Plan", "Flexible Slot Booking"],
  },
  {
    id: "mobility-recovery",
    name: "Recovery & Contrast Suite",
    tag: "LONGEVITY & REHAB",
    subtitle: "Ice Bath, Steam, Sauna & Assisted Stretch",
    description:
      "Bounce back faster between heavy gym sessions with 4°C cold plunges, dry sauna, steam rooms, and physiotherapist-guided joint mobility.",
    duration: "40 MIN",
    intensity: "Moderate",
    image: "/images/studio-bengaluru.jpg",
    highlights: ["4°C Cold Plunge", "Steam & Dry Sauna", "Assisted Mobility"],
  },
];

export const TRAINERS: Trainer[] = [
  {
    id: "vikram-rathore",
    name: "Vikram Rathore",
    role: "Head Strength Coach",
    branchCity: "Mumbai • Bandra West",
    specialty: "Powerlifting & Hypertrophy",
    credentials: "CSCS • Ex-National Weightlifting Camp",
    quote: "Consistency with the basics — squats, presses, rows, and sleep — beats every shortcut.",
  },
  {
    id: "ananya-iyer",
    name: "Ananya Iyer",
    role: "Lead Transformation & Rehab Coach",
    branchCity: "Bengaluru • Indiranagar",
    specialty: "Body Recomposition & Mobility",
    credentials: "M.Sc. Sports Physiotherapy • ACE CPT",
    quote: "Great coaching builds strength you can feel in your daily energy, posture, and confidence.",
  },
  {
    id: "kabir-malhotra",
    name: "Kabir Malhotra",
    role: "Head Conditioning Trainer",
    branchCity: "New Delhi • Hauz Khas",
    specialty: "Fat Loss & Metabolic Conditioning",
    credentials: "CrossFit L2 • Ironman 70.3 Finisher",
    quote: "Delhi mornings start at 5:30 AM on the turf. Show up, put in the work, and the results follow.",
  },
];

export const TESTIMONIALS: Testimonial[] = [
  {
    id: "t-rohan",
    name: "Rohan Deshmukh",
    city: "Mumbai (MUM-01)",
    branchCode: "MUM-01",
    membership: "All-India Gym Pass",
    resultBadge: "-14 kg in 5 Months",
    rating: 5,
    quote:
      "I travel between Mumbai, Bengaluru, and Delhi every month for work. Walking into any IronCore gym with the same pass and exact same equipment quality kept my routine unbroken.",
  },
  {
    id: "t-meera",
    name: "Meera Nair",
    city: "Bengaluru (BLR-01)",
    branchCode: "BLR-01",
    membership: "1-on-1 Personal Training",
    resultBadge: "First 100kg Deadlift",
    rating: 5,
    quote:
      "The trainers at Indiranagar fixed my lower-back form in week one. Spotless locker rooms, zero pushy sales vibes, and the cold plunge after leg day is unreal.",
  },
  {
    id: "t-arjun",
    name: "Arjun Kapoor",
    city: "New Delhi (DEL-01)",
    branchCode: "DEL-01",
    membership: "All-India Gym Pass",
    resultBadge: "+6 kg Lean Muscle",
    rating: 5,
    quote:
      "Best free-weight floor in South Delhi. No waiting 20 minutes for a squat rack even at 7 PM, and the live floor-count on the site helps me time my workouts.",
  },
  {
    id: "t-sneha",
    name: "Sneha Reddy",
    city: "Hyderabad (HYD-01)",
    branchCode: "HYD-01",
    membership: "Hyderabad Local",
    resultBadge: "Completed First Hyrox",
    rating: 5,
    quote:
      "The turf sled lane and Concept2 rowers at Jubilee Hills prepped me for my first endurance race. Clean, well-lit, and genuinely supportive community.",
  },
  {
    id: "t-vikas",
    name: "Vikas Kulkarni",
    city: "Pune (PNQ-01)",
    branchCode: "PNQ-01",
    membership: "IronCore Pro + PT",
    resultBadge: "-11 kg Fat Loss",
    rating: 5,
    quote:
      "The Koregaon Park open-air turf and structured 6 AM strength sessions completely changed my mornings. My trainer customized my macros around home-cooked Maharashtrian meals.",
  },
  {
    id: "t-anindita",
    name: "Anindita Sen",
    city: "Kolkata (CCU-01)",
    branchCode: "CCU-01",
    membership: "All-India Gym Pass",
    resultBadge: "90kg Squat PR",
    rating: 5,
    quote:
      "Park Street has the best-maintained dumbbells and racks in Kolkata. Even when I fly to Mumbai for client meetings, I never miss a leg day.",
  },
];

export const FAQS: FaqItem[] = [
  {
    id: "faq-roaming",
    question: "How does the All-India Gym Pass work across 8 cities?",
    answer:
      "With the All-India Gym Pass, your biometric profile is synced across all 8 IronCore branches in Mumbai, Bengaluru, New Delhi, Kolkata, Hyderabad, Pune, Chennai, and Jaipur. Just walk in and scan at reception — no prior transfer paperwork needed.",
  },
  {
    id: "faq-trial",
    question: "What is included in the 1-Day Free Gym Trial?",
    answer:
      "Your complimentary pass includes full access to the free-weight floor, cardio theater, functional turf zone, a 20-minute trainer orientation, and locker/steam/sauna access at your selected branch.",
  },
  {
    id: "faq-freeze",
    question: "Can I pause my membership if I travel internationally or take a break?",
    answer:
      "Yes. Annual members receive up to 30 days of membership freeze per year, and All-India Gym Pass monthly members get 14-day travel freeze protection at zero extra charge.",
  },
  {
    id: "faq-gst",
    question: "Do you provide GST invoices for corporate wellness reimbursement?",
    answer:
      "Yes, every membership and personal training invoice includes our registered GSTIN and itemized breakup so you can easily claim corporate fitness reimbursements.",
  },
  {
    id: "faq-pt",
    question: "Are personal trainers and Indian-diet meal plans included?",
    answer:
      "General floor trainers are always available for form checks and spotting. Dedicated 1-on-1 personal training, monthly InBody scans, and customized Indian-diet macro plans are included in IronCore Pro + PT or available as add-on packs.",
  },
];
