// Static knowledge base for the Smart Election Guide.
// Simple logic-based responses — no heavy AI needed.

export type Step = {
  id: string;
  title: string;
  emoji: string;
  short: string;
  details: string[];
};

export const STEPS: Step[] = [
  {
    id: "register",
    title: "Voter Registration",
    emoji: "📝",
    short: "Sign up to become an official voter (Form 6).",
    details: [
      "You must be 18+ years old on the qualifying date.",
      "Visit voters.eci.gov.in or use the Voter Helpline App.",
      "Fill Form 6 — give name, address, date of birth.",
      "Upload a photo, age proof and address proof.",
      "Done! You'll get an application number to track status.",
    ],
  },
  {
    id: "voter-id",
    title: "Voter ID (EPIC) Creation",
    emoji: "🪪",
    short: "Get your EPIC card after registration is approved.",
    details: [
      "After Form 6 is verified by BLO (Booth Level Officer).",
      "You can download a digital e-EPIC from the ECI website.",
      "Physical card is also delivered to your address.",
      "Keep your EPIC number safe — you'll need it everywhere.",
    ],
  },
  {
    id: "verify",
    title: "Verify Name in Voter List",
    emoji: "🔍",
    short: "Make sure your name is in the official roll.",
    details: [
      "Go to electoralsearch.eci.gov.in.",
      "Search by EPIC number, name or mobile.",
      "If name is missing → file Form 6 again or contact BLO.",
      "Always verify a few weeks BEFORE election day.",
    ],
  },
  {
    id: "booth",
    title: "Find Your Polling Booth",
    emoji: "📍",
    short: "Know where exactly to go on voting day.",
    details: [
      "Polling booth is mentioned in your voter slip.",
      "You can also check on the Voter Helpline App.",
      "Booths are usually within 2 km of your home.",
      "Reach early to avoid long queues.",
    ],
  },
  {
    id: "vote",
    title: "Voting using EVM",
    emoji: "🗳️",
    short: "Press the button next to your candidate.",
    details: [
      "Show ID proof to the polling officer.",
      "Officer marks your finger with indelible ink.",
      "Sign the register and collect a slip.",
      "Inside the booth — press the blue button next to your chosen candidate.",
      "VVPAT slip appears for 7 seconds — verify your vote.",
    ],
  },
  {
    id: "results",
    title: "Counting & Results",
    emoji: "📊",
    short: "Votes are counted on a fixed day.",
    details: [
      "All EVMs are stored in strong rooms with security.",
      "On counting day, votes are tallied round-by-round.",
      "Results are announced live on ECI and news channels.",
      "Winner takes oath as your representative. 🎉",
    ],
  },
];

export const TIMELINE = [
  { id: "announce", label: "Announcement", emoji: "📢", desc: "ECI announces the election dates." },
  { id: "register", label: "Registration", emoji: "📝", desc: "Last date to add your name to the voter list." },
  { id: "campaign", label: "Campaign", emoji: "🎤", desc: "Candidates campaign for your vote." },
  { id: "voting", label: "Voting Day", emoji: "🗳️", desc: "You go and cast your vote." },
  { id: "counting", label: "Counting", emoji: "📊", desc: "Results are declared." },
];

export const MYTHS = [
  {
    myth: "You cannot vote without a Voter ID card.",
    fact: "If your name is in the voter list, you can vote with any 1 of 12 alternate IDs (Aadhaar, Passport, Driving License, PAN, etc.).",
  },
  {
    myth: "EVMs can be hacked easily.",
    fact: "Indian EVMs are standalone machines — not connected to internet or any network. Plus, VVPAT lets you verify your vote.",
  },
  {
    myth: "First-time voters need special permission.",
    fact: "No special permission needed. Just register via Form 6 once you turn 18.",
  },
  {
    myth: "If I miss voting once, I lose my voter ID.",
    fact: "Your voter ID remains valid for life. Missing one election doesn't cancel it.",
  },
  {
    myth: "NOTA wastes your vote.",
    fact: "NOTA is a valid democratic choice — it shows you rejected all candidates.",
  },
  {
    myth: "You can vote from anywhere in India.",
    fact: "You can only vote at the polling booth assigned to your registered address.",
  },
];

export const FAQS = [
  {
    q: "What if my name is not in the voter list?",
    a: "Don't panic! File Form 6 immediately on voters.eci.gov.in or contact your area's BLO. If it's election day and your name is missing, sadly you cannot vote this time — but get registered for the next one.",
  },
  {
    q: "Can I vote without a Voter ID card?",
    a: "Yes! If your name is in the voter list, you can use Aadhaar, Passport, Driving License, PAN card, MNREGA card, bank passbook with photo, or any of the 12 ECI-approved IDs.",
  },
  {
    q: "What is VVPAT?",
    a: "VVPAT (Voter Verifiable Paper Audit Trail) is a small printer next to the EVM. After you press your button, it shows a paper slip for 7 seconds with your candidate's name and symbol — so you can confirm your vote was recorded correctly.",
  },
  {
    q: "Can I vote if I am out of my city on election day?",
    a: "Currently you must vote at your registered polling booth. Service voters and some categories can use postal ballots. Plan your travel around voting day!",
  },
  {
    q: "What is NOTA?",
    a: "NOTA = None Of The Above. It's the last button on the EVM. Use it if you don't want to vote for any candidate — it's still a valid vote.",
  },
  {
    q: "How long does voting take?",
    a: "The actual voting takes less than 2 minutes inside the booth. But waiting in queue can take 15 minutes to 1 hour depending on rush. Go early!",
  },
  {
    q: "Will my vote remain secret?",
    a: "100% yes. EVM doesn't record who voted for whom in any traceable way. Your choice is completely confidential.",
  },
  {
    q: "What documents do I need on voting day?",
    a: "Your Voter ID (EPIC) is best. If you don't have it, carry Aadhaar or any government photo ID. Also useful: the voter slip distributed by BLO.",
  },
];

export const CHECKLIST_ITEMS = [
  { id: "age", label: "I am 18 years or older", emoji: "🎂" },
  { id: "registered", label: "I have registered as a voter (Form 6)", emoji: "📝" },
  { id: "epic", label: "I have my Voter ID (EPIC) or e-EPIC", emoji: "🪪" },
  { id: "listed", label: "My name is verified in the voter list", emoji: "✅" },
  { id: "booth", label: "I know my polling booth address", emoji: "📍" },
  { id: "id-proof", label: "I have a valid photo ID ready", emoji: "🆔" },
  { id: "voted", label: "I have voted! 🎉", emoji: "🗳️" },
];
