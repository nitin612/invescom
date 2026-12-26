import mayankPhoto from '../assets/mentors/mayank.jpg'
import vinayakPhoto from '../assets/mentors/vinayak.jpg'
import heroMentors from '../assets/hero-mentors.jpg'

export const HERO_PHOTO = heroMentors

export const YOUTUBE_URL = 'https://www.youtube.com/@teaminvescom'
export const CONTACT_EMAIL = 'hello@invescom.in'
export const WHATSAPP = { display: '+91 88722 86363', url: 'https://wa.me/918872286363' }

// Amounts in rupees. Used by the landing page, the join page and the payment stub.
export const PRICE = {
  intro: 9999,
  renewal: 15000,
  // Shown under the price once confirmed, for example 'Inclusive of GST'.
  taxNote: '',
}

// The batch strip at the top of the page. Fill in startDate (e.g. '5 January 2027') and seats (e.g. 50) when known;
// empty values are simply left out.
export const BATCH = {
  name: 'Batch 1',
  status: 'Enrolment open',
  startDate: '',
  seats: '',
}

// The numbers strip under the hero. Update as the channels grow.
export const STATS = [
  { value: '4 Lakh+', label: 'Views' },
  { value: '20,000+', label: 'Followers on Twitter' },
  { value: '8,000+', label: 'Subscribers on YouTube' },
]

// The three offerings under the numbers strip. Only an offering with an `href` is a link;
// the others show their `status` until they have a page of their own.
export const PROGRAMS = [
  {
    key: 'membership',
    title: 'Membership',
    text: 'A year inside INVESCOM: a model portfolio built in front of you, a live course for learners enrolled by 15th January, a daily dashboard and bi-weekly Q&A.',
    href: '#membership',
    cta: 'See the membership',
  },
  {
    key: 'workshop',
    title: 'Workshop',
    text: 'Focused, hands-on sessions on reading a business, its numbers and its management.',
    status: 'Coming soon',
  },
  {
    key: 'corporate',
    title: 'Corporate Learning',
    text: 'Investing and financial literacy programmes for teams, run with your organisation.',
    status: 'Coming soon',
  },
]

// Optional images for the three pillars: put a file in public/images and set image: '/images/learn.webp'.
// Prompts for generating them are in docs/image-prompts.md; without an image the card shows a gradient and icon.
export const PILLARS = [
  {
    title: 'Learn',
    text: 'A live course in your first month for learners enrolled by 15th January on reading a business, its numbers and its management.',
    image: '',
  },
  {
    title: 'Track',
    text: 'Follow every position in the model portfolio, with the thesis and each update as it happens.',
    image: '',
  },
  {
    title: 'Allocate',
    text: 'See how much money goes where, and why. The skill most investors never get taught.',
    image: '',
  },
]

// Free channel versus membership. true / false render as marks, strings render as text.
export const COMPARISON = [
  { feature: 'Deep dive research videos', free: true, member: true },
  { feature: 'A real portfolio built from scratch, in front of you', free: false, member: true },
  { feature: 'Thesis and updates for every position', free: false, member: true },
  { feature: 'Position sizing and allocation explained', free: false, member: true },
  { feature: 'Live course for learners enrolled by 15th January', free: false, member: true },
  { feature: 'Listen to the market with the daily dashboard', free: false, member: true },
  { feature: 'Bi-weekly live Q&A with Mayank and Vinayak', free: false, member: true },
  { feature: 'Price', free: 'Free', member: '₹9,999 until 15th Jan (₹15,000 onwards)' },
]

// Real comments from members or viewers only, with their permission. The section stays hidden while this is empty.
// Shape: { quote: '...', name: 'First name L.', source: 'YouTube comment' }
export const REVIEWS = []

export const formatINR = (n) => `₹${n.toLocaleString('en-IN')}`

export const NAV_LINKS = [
  { id: 'instructors', label: 'Instructors' },
  { id: 'offerings', label: 'Offerings' },
  { id: 'membership', label: 'Membership' },
  { id: 'approach', label: 'Model Portfolio' },
  { id: 'faqs', label: 'FAQs' },
]

// Photos are cropped from the YouTube banner for now. Replace with proper portraits when available.
// Add an `experience` line to each mentor once it is confirmed; the card shows it when present.
// `bio` is the short write-up on the back of the hero card. These are drafts: replace them with your own words.
// `links`: an empty value hides that icon on the card.
export const MENTORS = [
  {
    slug: 'mayank',
    name: 'Mayank',
    fullName: 'Mayank Kapur',
    role: 'Co-founder',
    credential: 'MBA Offer Holder, Oxford & MIT',
    short: 'Oxford & MIT Offer',
    photo: mayankPhoto,
    bio: 'Mayank holds MBA offers from two of the world’s top universities: Oxford and MIT. He started investing in 2020 and built a following of over 17.5K on Twitter. He also oversees his family’s metal casting business, bringing on-ground Indian manufacturing insights alongside deeply researched companies—plus perspectives from a top-ranked MBA when he joins one this year.',
    links: { youtube: YOUTUBE_URL, twitter: '', linkedin: '' },
  },
  {
    slug: 'vinayak',
    name: 'Vinayak',
    fullName: 'Vinayak Khosla',
    role: 'Co-founder',
    credential: 'IIM Indore',
    short: 'IIM Indore',
    photo: vinayakPhoto,
    bio: 'Vinayak is pursuing his MBA at IIM Indore, where he was one of only two students selected for the Goldman Sachs Global Investing Internship. In the markets since high school, he excels at breaking down complex topics into easily understandable insights. With 5,000+ listed companies in India, chances are he has already read through all the good ones—check out his deep dives on Twitter.',
    links: { youtube: YOUTUBE_URL, twitter: '', linkedin: '' },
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

// Illustrated themes used in The Novel Approach section.
export const APPROACH_STOCKS = [
  {
    name: 'Specialised Aerospace Metal Casting Company',
    note: 'Precision investment castings for specialised aerospace, industrial and export customers.',
    weight: 24,
  },
  {
    name: 'One-of-a-Kind Pharma Company',
    note: 'Differentiated pharmaceutical business with a strong global footprint.',
    weight: 22,
  },
  {
    name: 'World’s Largest Electrical Equipment Supplier',
    note: 'Critical high-voltage equipment tied to the global power transmission build-out.',
    weight: 20,
  },
  {
    name: 'EMS Player with the Best-Executing Management',
    note: 'Electronics manufacturing services driven by strong execution and operational discipline.',
    weight: 18,
  },
  {
    name: 'Undervalued Business Pivoting to Data Centres',
    note: 'Re-rating opportunity as the business expands into data centre infrastructure.',
    weight: 16,
  },
]

export const STOCKS = [
  {
    name: 'Investment & Precision Castings',
    sector: 'Engineering',
    note: 'Precision investment castings for aerospace, automotive, industrial and export customers.',
    weight: 24,
  },
  {
    name: 'Standard Electricals',
    sector: 'Electricals',
    note: 'Electrical products with exposure to power and infrastructure demand.',
    weight: 22,
  },
  {
    name: 'Yash Highvoltage',
    sector: 'Electrical equipment',
    note: 'Transformer bushings, tied to the power transmission build-out.',
    weight: 20,
  },
  {
    name: 'Aimtron Electronics',
    sector: 'Electronics manufacturing',
    note: 'Electronics manufacturing services and PCB design.',
    weight: 18,
  },
  {
    name: 'Sharda Motors',
    sector: 'Automotive components',
    note: 'Exhaust systems, suspension and lightweighting components for Indian OEMs.',
    weight: 16,
  },
  {
    name: 'Raymond',
    sector: 'Engineering & Real Estate',
    note: 'Diversified business spanning engineering, real estate and consumer brands.',
    weight: 14,
  },
]

export const OFFERINGS = [
  {
    title: 'Model Portfolio',
    text: 'Built from scratch at the start of your batch, with every entry and position size explained.',
  },
  {
    title: 'Live course for learners enrolled by 15th January',
    text: 'Live classes through your first month for learners enrolled by 15th January, covering how to read a business and its numbers.',
  },
  {
    title: 'Learn mental models to find multibaggers',
    text: 'Practical mental models to evaluate business quality, competitive moats and long-term compounding.',
  },
  {
    title: 'Listen to the market with the daily dashboard',
    text: 'A daily read on the market so you can listen to it closely, without the noise.',
  },
  {
    title: 'Bi-weekly Q&A session with us',
    text: 'Bring your questions every two weeks. We walk through the portfolio and what has changed.',
  },
]

export const FAQS = [
  {
    q: 'Is INVESCOM a stock market course?',
    a: 'Not in the usual sense. For learners enrolled by 15th January, there is a live course in your first month, while the heart of the membership is a real portfolio that we build and run in front of you, with every decision explained.',
  },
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
    a: 'The introductory fee is ₹9,999 until 15th January. From 15th January onwards, the price is ₹15,000, and renewals from the second year onwards are ₹15,000 per year.',
  },
  {
    q: 'Do you give buy or sell tips?',
    a: 'No. INVESCOM is an educational membership. We share our research and our reasoning so that you can make your own decisions.',
  },
  {
    q: 'Will I get guaranteed returns?',
    a: 'No. Nobody can honestly guarantee stock market returns. INVESCOM is about learning to research, track and allocate on your own.',
  },
  {
    q: 'I am a complete beginner. Will I keep up?',
    a: 'Yes. For learners enrolled by 15th January, the live course in your first month covers the foundations before the portfolio work gets going.',
  },
  {
    q: 'What happens in the bi-weekly session?',
    a: 'Every two weeks, we review developments in the portfolio companies, discuss ideas under research and answer your questions live.',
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
