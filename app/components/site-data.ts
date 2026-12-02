import cableLegTraining from "../../assets/cable-leg-training.webp";
import cardioDeck from "../../assets/cardio-deck.webp";
import cardioSession from "../../assets/cardio_session.webp";
import deadlift from "../../assets/deadlift.webp";
import dumbbellBenchRows from "../../assets/dumbbell-bench-rows.webp";
import dumbbellWeightZone from "../../assets/dumbbell-weight-zone.webp";
import functionalTrainingZone from "../../assets/functional-training-zone.webp";
import gymEntryStrengthArea from "../../assets/gym-entry-strength-area.webp";
import hyrox from "../../assets/hyrox.webp";
import hyroxSledZone from "../../assets/hyrox-sled-zone.webp";
import plateLoadedMachineZone from "../../assets/plate-loaded-machine-zone.webp";
import skiErg from "../../assets/skireg.webp";
import strengthTrainingArea from "../../assets/strength-training-area.webp";
import yogaSession from "../../assets/yoga.webp";
import zumbaSession from "../../assets/zumba.webp";
import boxing from "../../assets/boxing.webp";

export const GOALS = [
  { id: "muscle", name: "Build muscle", detail: "Add size and strength", heading: "Get stronger every week.", sub: "Heavy racks, progressive programs and coaches who track your lifts.", tier: 1 },
  { id: "fat", name: "Lose fat", detail: "Burn more, feel lighter", heading: "Lose fat. Keep your energy.", sub: "Conditioning work, strength training and a plan you can actually stick to.", tier: 1 },
  { id: "fit", name: "Get fit", detail: "Move better, feel better", heading: "Feel good in your body.", sub: "Friendly coaching and open floor time, whatever your starting point.", tier: 0 },
  { id: "perf", name: "Perform", detail: "Sport, speed and power", heading: "Train for the thing you play.", sub: "Speed, power and mobility work built around your sport.", tier: 3 },
] as const;

export type Goal = (typeof GOALS)[number];
export type GoalId = Goal["id"];

export const LEVELS = ["Brand new", "Some experience", "I train regularly"] as const;

export const TRAINING = [
  { name: "Strength", panel: "p1", title: "Strength training", text: "Squat racks, platforms and a full dumbbell wall. Coaches check your form and plan your progression.", tags: ["Powerlifting","Hypertrophy","Beginner basics"], image: deadlift, imageAlt: "Athlete performing a deadlift" },
  { name: "HYROX", panel: "p3", title: "HYROX training", text: "Race-style training: running, sleds, rowing, ski erg and wall balls. Train in a team or go solo.", tags: ["Race simulation","Sled work","Pacing"], image: hyrox, imageAlt: "HYROX athlete pushing a sled" },
  { name: "Conditioning", panel: "p4", title: "Conditioning", text: "Fast, sweaty circuits that build stamina and burn fat. A coach sets the pace and you just show up.", tags: ["Circuits","Intervals","Boxing fitness"], image: boxing, imageAlt: "Sled push conditioning zone" },
] as const;

export const ACTIVITIES = [
  {
    name: "Yoga",
    category: "Move with intention",
    description: "Guided flows, mobility, and breathwork to help you reset, build flexibility, and feel better in every lift.",
    image: yogaSession,
    alt: "Yoga session promoting balance, flexibility and strength",
  },
  {
    name: "Zumba",
    category: "Find your rhythm",
    description: "Easy-to-follow choreography, upbeat music, and a room full of energy—dance your way through a proper workout.",
    image: zumbaSession,
    alt: "High-energy Zumba dance workout",
  },
  {
    name: "Cardio sessions",
    category: "Build your engine",
    description: "Coach-led intervals and steady-state sessions across the cardio floor to build endurance at your own pace.",
    image: cardioSession,
    alt: "Cardio workout with gym members on machines",
  },
] as const;

export const PROGRAMS = [
  ["Open gym access","Full floor, racks and cardio, on your own schedule","fit"],
  ["Personal training","One-to-one coaching with a program built for you","muscle"],
  ["Strength program","A progressive lifting plan with coach feedback","muscle"],
  ["Fat-loss program","8 weeks of training, habits and weekly check-ins","fat"],
  ["HYROX & athlete prep","Race-style blocks, speed and power testing","perf"],
  ["Free fitness assessment","Body scan, movement check and a goal plan","fit"],
] as const;

export const TIERS = [
  { name: "1 month", months: 1, price: 2000 },
  { name: "3 months", months: 3, price: 5500 },
  { name: "6 months", months: 6, price: 9000 },
  { name: "12 months", months: 12, price: 16000 },
] as const;

export const EVENTS = [
  ["Dec 2026","Fun Friday","A relaxed end-of-week session with group workouts, games and a few surprises. Bring your energy and train with the crew.","All members","e4"],
  ["Jan 2027","CPR Training","A practical emergency-response session covering CPR basics and how to react confidently in a medical emergency.","Limited seats","e5"],
] as const;

export const GALLERY = [
  ["Main floor", "s1", strengthTrainingArea, "Strength training area"],
  ["Squat racks in action", "s2", dumbbellWeightZone, "Dumbbell and weight training zone"],
  ["Cardio deck", "s3", cardioDeck, "Cardio machines by the windows"],
  ["SkiErg training", "s2", skiErg, "SkiErg machine in the cardio training area"],
  ["Sled lane", "s2", hyroxSledZone, "HYROX sled training zone"],
  ["Saturday morning crowd", "s1", gymEntryStrengthArea, "Gym entry and strength area"],
  ["Mobility zone", "s3", functionalTrainingZone, "Functional and mobility training zone"],
  ["Free weights", "s2", dumbbellBenchRows, "Dumbbell bench and free-weight area"],
  ["Coaching a lift", "s3", cableLegTraining, "Cable and leg-training machines"],
  ["Event night", "s1", plateLoadedMachineZone, "Plate-loaded strength machines"],
] as const;

export const GALLERY_END_GAP = 96;

export const REVIEWS = [
  [
    "shanta shalini Ekka",
    "The gym has the perfect ambience to stay motivated and focused throughout every workout. The equipment is modern, well-maintained and has everything needed for effective training. The trainers are highly knowledgeable, supportive and always …"
  ],
  [
    "Sushree Manasi Patel",
    "Hands down one of the best gym in the area! The equipment is top-tier, well-maintained, and never feels cluttered even during peak hours. The atmosphere is super motivating, and the trainers genuinely care about your progress. Whether …"
  ],
  [
    "Thakit Sahu",
    "I’ve been a member here for a few months, and I can honestly say it’s one of the best gyms I’ve ever joined. The facility is always spotless, and the equipment is modern and well-maintained. The trainers are both knowledgeable and …"
  ],
  [
    "Rajat Sendriya",
    "Brilliant environment for workout with exact guidance and surreal technique oriented equipment 💪… worth taking membership here💫"
  ],
  [
    "Jignyasa Patel",
    "Perfect gym... seems so perfect. Also, there are many new machines being set up for the ease of clients. All the trainers are really supportive.."
  ],
  [
    "DIGVIJAY PATANKAR",
    "Great gym with good equipment, clean environment, and a positive atmosphere. The staff are friendly and supportive."
  ],
  [
    "Soumya Ranjan Pattnaik",
    "Nice ambience with all highly mechanised equipment and hygiene with all the well experienced trainers and proper guidance. Worth every penny for sure😃"
  ],
  [
    "Jay Deyy!!",
    "Absolutely loved my experience here! The Zumba classes are energetic, fun, and motivating, making workouts feel exciting rather than tiring. The yoga sessions are peaceful and well-guided, helping with flexibility, relaxation, and overall …"
  ]
] as const;
