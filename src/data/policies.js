// Policy pages required by payment gateways (Cashfree checks for these before activating an account).
// DRAFT wording: have it reviewed, especially the refund terms, which are a business decision.
// Each page is a list of sections; a section's body is a list of paragraphs or { list: [...] }.

import { LEGAL, PRICE, formatINR } from './site'

const contactLine = [LEGAL.email, LEGAL.phone].filter(Boolean).join(' or ')

export const POLICIES = {
  terms: {
    title: 'Terms and Conditions',
    intro: `These terms apply when you use this website or buy an INVESCOM membership. By paying for a membership you agree to them.`,
    sections: [
      {
        heading: 'Who we are',
        body: [
          `INVESCOM ("we", "us") runs an educational membership about researching and investing in Indian listed companies. The website and membership are operated by ${LEGAL.name}.`,
        ],
      },
      {
        heading: 'What the membership includes',
        body: [
          'A paid membership gives you, for the period you have paid for:',
          {
            list: [
              'Access to the model portfolio, built from scratch at the start of your batch, with the reasoning shared.',
              'A live course during your first month for learners enrolled by 15th January.',
              'The members only daily dashboard.',
              'A bi-weekly live Q&A session.',
            ],
          },
          'Schedules and formats may change over time. If something you paid for is permanently withdrawn, we will tell you and offer a fair alternative or a pro rata refund.',
        ],
      },
      {
        heading: 'Education, not advice',
        body: [
          'Everything we share, including the model portfolio, research notes and sessions, is for education only. It is not investment advice, research advice or a recommendation to buy, sell or hold any security, and it does not consider your personal circumstances.',
          'You are solely responsible for your own investment decisions. Investments in the securities market are subject to market risks. Past performance does not indicate future returns.',
        ],
      },
      {
        heading: 'Fees and renewal',
        body: [
          `The introductory fee is ${formatINR(PRICE.intro)} until 15th January, and ${formatINR(PRICE.renewal)} from 15th January onwards. From the second year the membership renews at ${formatINR(PRICE.renewal)} per year. We will remind you before any renewal, and you can choose not to renew.`,
          'Prices are in Indian rupees. Payments are processed by our payment partner; we never see or store your card, UPI or bank details.',
        ],
      },
      {
        heading: 'Your account',
        body: [
          'The membership is for you alone. Please do not share your access, recordings, notes or dashboard with others or republish them. We may suspend access, without refund, if content is shared or resold.',
        ],
      },
      {
        heading: 'Our content',
        body: [
          'All course material, recordings, notes and the INVESCOM name and logo belong to us. You may use them for your own learning only.',
        ],
      },
      {
        heading: 'Limitation of liability',
        body: [
          'To the extent the law allows, we are not liable for any investment loss or for indirect losses arising from use of the membership. Our total liability to you is limited to the fee you paid in the twelve months before the claim.',
        ],
      },
      {
        heading: 'Changes and governing law',
        body: [
          'We may update these terms. The version on this page applies from the date shown. These terms are governed by the laws of India, and courts in ' +
            LEGAL.jurisdiction +
            ' have jurisdiction.',
        ],
      },
    ],
  },

  privacy: {
    title: 'Privacy Policy',
    intro: 'This explains what personal information we collect, why, and the choices you have.',
    sections: [
      {
        heading: 'What we collect',
        body: [
          {
            list: [
              'When you enrol: your name, email, mobile number, city, and your answers about investing experience.',
              'When you ask a question: your name, email and message.',
              'When you pay: an order reference and payment status from our payment partner. We do not receive or store card, UPI or bank details.',
              'Basic technical data such as your IP address, used to keep the site secure and to prevent abuse.',
            ],
          },
        ],
      },
      {
        heading: 'How we use it',
        body: [
          {
            list: [
              'To provide the membership, onboard you and contact you about your batch.',
              'To send receipts and important updates about your membership.',
              'To answer your questions.',
              'To meet legal, tax and accounting obligations.',
            ],
          },
          'We do not sell your personal information. We do not send marketing messages unless you have agreed to them.',
        ],
      },
      {
        heading: 'Who we share it with',
        body: [
          'Only the service providers we need to run the membership: our payment partner (Cashfree Payments), our email provider and our hosting provider. They may only use your information to provide their service to us. We may also disclose information where the law requires it.',
        ],
      },
      {
        heading: 'How long we keep it',
        body: [
          'We keep member records for as long as you are a member and afterwards for as long as tax and accounting laws require. Questions sent through the website are deleted after two years.',
        ],
      },
      {
        heading: 'Your rights',
        body: [
          `You can ask to see, correct or delete your personal information, or withdraw consent, by writing to ${contactLine}. We follow the Digital Personal Data Protection Act, 2023, and will respond within 30 days.`,
        ],
      },
      {
        heading: 'Cookies',
        body: [
          'The site uses only what it needs to work, such as remembering your enrolment form while the tab is open. We do not use advertising cookies.',
        ],
      },
    ],
  },

  'refund-policy': {
    title: 'Refund and Cancellation Policy',
    intro: 'We want you to join with confidence. Here is how cancellations and refunds work.',
    sections: [
      {
        heading: 'Cancelling before your batch starts',
        body: [
          'If you cancel within 7 days of payment and before your batch has started, we will refund the full amount.',
        ],
      },
      {
        heading: 'After your batch starts',
        body: [
          'Once your batch has started, the portfolio work and course material have been shared, so the fee is not refundable. You keep access until the end of the period you paid for.',
        ],
      },
      {
        heading: 'Renewals',
        body: [
          'You can cancel a renewal any time before it is charged. If a renewal is charged and you write to us within 7 days without having used the new period, we will refund it in full.',
        ],
      },
      {
        heading: 'Payments that fail or are charged twice',
        body: [
          'If money is debited but your payment fails, or you are charged twice, the extra amount is refunded in full. Banks usually reverse failed payments on their own within a few working days.',
        ],
      },
      {
        heading: 'How to ask for a refund',
        body: [
          `Write to ${contactLine} with your order number. Approved refunds are processed within 7 working days to the original payment method. Your bank may take a few more days to show it.`,
        ],
      },
    ],
  },

  'delivery-policy': {
    title: 'Membership Access and Delivery',
    intro: 'INVESCOM is a digital membership. Nothing is shipped physically.',
    sections: [
      {
        heading: 'When you get access',
        body: [
          'You get an email confirming your payment immediately. Within 24 hours of payment we reach out by email and WhatsApp with your onboarding details.',
          'For learners enrolled by 15th January, the live course runs through your first month, and the model portfolio is built when your batch starts. We share the dates before you join and again during onboarding.',
        ],
      },
      {
        heading: 'If you do not hear from us',
        body: [`If you have paid and have not heard from us within 24 hours, write to ${contactLine} with your order number.`],
      },
    ],
  },
}

export const POLICY_LINKS = [
  { to: '/terms', label: 'Terms and Conditions' },
  { to: '/privacy', label: 'Privacy Policy' },
  { to: '/refund-policy', label: 'Refund and Cancellation' },
  { to: '/delivery-policy', label: 'Access and Delivery' },
  { to: '/contact', label: 'Contact Us' },
]
