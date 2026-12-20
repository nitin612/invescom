import mayankPhoto from '../assets/mentors/mayank.jpg'
import vinayakPhoto from '../assets/mentors/vinayak.jpg'

export const YOUTUBE_URL = 'https://www.youtube.com/@teaminvescom'
export const CONTACT_EMAIL = 'hello@invescom.in'
export const WHATSAPP = { display: '+91 88722 86363', url: 'https://wa.me/918872286363' }

// Amounts in rupees. Used by the landing page, the join page and the payment stub.
export const PRICE = {
  intro: 9999,
  renewal: 15000,
}

export const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

export const NAV_LINKS = [
  { id: 'mentors', label: "Who You'll Work With", hint: 'Mayank and Vinayak' },
  { id: 'approach', label: 'Learn By Doing', hint: 'The model portfolio method' },
  { id: 'track-record', label: 'Track Record', hint: 'The stock list, so far' },
  { id: 'offering', label: 'Offering', hint: 'What your membership includes' },
  { id: 'faqs', label: 'FAQs', hint: 'Answers before you join' },
]

// Photos are cropped from the YouTube banner for now. Replace with proper portraits when available.
// Add an `experience` line to each mentor once it is confirmed; the card shows it when present.
export const MENTORS = [
  {
    slug: 'mayank',
    name: 'Mayank',
    role: 'Co-founder',
    credential: 'MBA, University of Oxford',
    short: 'Oxford MBA',
    photo: mayankPhoto,
  },
  {
    slug: 'vinayak',
    name: 'Vinayak',
    role: 'Co-founder',
    credential: 'IIM Indore',
    short: 'IIM Indore',
    photo: vinayakPhoto,
  },
]

export const APPROACH_STEPS = [
  {
    title: 'Independence is the aim',
    text: 'Our aim is to make you an independent investor, someone who can research, decide and allocate without waiting for anyone else.',
    caption: 'Every member starts here',
  },
  {
    title: 'Your contribution is placed in a fund',
    text: 'Your contribution to INVESCOM is placed in a fund that belongs to your batch.',
    caption: 'Contributions pooled for the batch',
  },
  {
    title: 'The portfolio is built in front of you',
    text: 'When your batch starts, that fund is used to build a portfolio from scratch, right in front of you.',
    caption: 'Positions opened from zero',
  },
  {
    title: 'Ideas, thesis and updates, shared',
    text: 'We share every idea, the thesis behind it, updates as the business develops, and what we expect from it.',
    caption: 'Each position carries its reasoning',
  },
  {
    title: 'You learn allocation',
    text: 'Money is deployed based on our experience. You see how much goes where, and why, which is the part most courses never teach.',
    caption: 'Sizing follows conviction',
  },
]

export const STOCKS = [
  {
    name: 'Investment & Precision Castings',
    sector: 'Engineering',
    note: 'Precision investment castings for automotive, industrial and export customers.',
    weight: 24,
  },
  {
    name: 'Marksans Pharma',
    sector: 'Pharmaceuticals',
    note: 'Generic and OTC formulations with a large export business.',
    weight: 22,
  },
  {
    name: 'Yash Highvoltage',
    sector: 'Electrical equipment',
    note: 'Transformer bushings, tied to the power transmission build out.',
    weight: 20,
  },
  {
    name: 'Aimtron Electronics',
    sector: 'Electronics manufacturing',
    note: 'Electronics manufacturing services and PCB design.',
    weight: 18,
  },
  {
    name: 'Standard Electricals',
    sector: 'Electricals',
    note: 'Electrical products with exposure to infrastructure demand.',
    weight: 16,
  },
]

export const OFFERINGS = [
  {
    title: 'Model Portfolio',
    text: 'Built from scratch at the start of your batch, with every entry and position size explained.',
  },
  {
    title: 'Live course for learners',
    text: 'Live classes through your first month, covering how to read a business and its numbers.',
  },
  {
    title: 'Exclusive daily dashboard',
    text: 'A daily read on the market so you can listen to it closely, without the noise.',
  },
  {
    title: 'Weekly Q&A session with us',
    text: 'Bring your questions every week. We walk through the portfolio and what has changed.',
  },
]

export const FAQS = [
  {
    q: 'Who is INVESCOM for?',
    a: 'Anyone who wants to research, select and size positions on their own. First time investors and experienced investors who want a structured process both fit well.',
  },
  {
    q: 'What does learn by doing mean here?',
    a: 'At the start of each batch we build a model portfolio from scratch. You follow every idea, thesis and allocation decision as it is made, instead of learning from theory alone.',
  },
  {
    q: 'How much does the membership cost?',
    a: 'The introductory fee is ₹9,999 for the first year. From the second year onwards the membership renews at ₹15,000 per year.',
  },
  {
    q: 'Do you give buy or sell tips?',
    a: 'No. INVESCOM is an educational membership. We share our research and our reasoning so that you can make your own decisions.',
  },
  {
    q: 'I am a complete beginner. Will I keep up?',
    a: 'Yes. The live course in your first month covers the foundations before the portfolio work gets going.',
  },
  {
    q: 'What happens in the weekly session?',
    a: 'We review developments in the portfolio companies, discuss ideas under research and answer your questions live.',
  },
  {
    q: 'Where can I see your work before joining?',
    a: 'Our YouTube channel, @teaminvescom, has free videos and market discussions.',
  },
]

// Latest uploads from @teaminvescom (December 2026). Update the list to feature different videos.
export const VIDEOS = [
  { id: 'AXxpMiPoOdc', title: 'Deep Dive: A good BESS and EV proxy', length: '35:01' },
  { id: '5v_j0FFk6n8', title: 'A company proxy to 4 themes: CDMO, Nuclear, Defence, Semiconductor', length: '37:02' },
  { id: 'vJmTEJq0_8E', title: 'Initiating Coverage: ADF Foods', length: '31:02' },
  { id: 'ltBoz9yB3J0', title: 'Initiating Coverage: Ddev Plastiks', length: '37:16' },
  { id: 'GLfeArLTLQM', title: 'Initiating Coverage: Rolex Rings (Growth Resurgence)', length: '30:32' },
]

// Business details shown on the policy and contact pages. Payment gateways check these match your KYC.
// Fill in the empty values before going live; the pages hide any line that is still empty.
export const LEGAL = {
  name: 'INVESCOM', // Registered business or legal entity name, as on your PAN or GST certificate
  address: '', // Full registered address
  phone: '', // Support phone number, e.g. +91 98xxx xxxxx
  email: CONTACT_EMAIL,
  gstin: '',
  jurisdiction: 'India', // City for the courts clause, e.g. 'Jalandhar, Punjab'
  updated: '20 December 2026',
  supportHours: 'Monday to Saturday, 10 am to 6 pm IST',
}
