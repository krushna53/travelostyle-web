// FAQs page (/faqs) content (Figma "FAQs" board, node 4582-1385), copy from
// the "General FAQs LANDING PAGE" content doc.
//
// `defaultOpen` mirrors the items Figma draws expanded.
// `link` (optional) renders as an external link after the answer; `answer`
// stays plain text because it also feeds the FAQPage JSON-LD.

import { TRAVEL_INSURANCE_URL } from "./insurance";

export const FAQ_SECTIONS = [
  {
    title: "About TravelOStyle",
    items: [
      {
        question: "What exactly is TravelOStyle?",
        answer:
          "TravelOStyle is a travel planning company that helps people find journeys that genuinely fit their lives. We offer ready-to-book itineraries across the world alongside a fully personalised, tailor-made service across travel styles like land, rail, cruises and private jet journeys. We aim to work with maximum transparency, honest guidance, and a genuine interest in getting the journey right for you.",
      },
      {
        question: "Who do you design journeys for?",
        answer:
          "We’re here to help anyone who wants to travel. TravelOStyle works across a wide range of budgets, travel styles, and group types. Whether you’re a solo traveller joining a group journey for the first time, a family planning a once-in-a-few-years trip, a couple looking for something private, or someone with a very specific idea in mind – we’re set up to help all of you.",
      },
      {
        question: "Are you a travel agent or tour operator?",
        answer:
          "We’re a bit of both, depending on what you need. TravelOStyle designs and operates our own journey which means we’re not simply reselling someone else’s package. We curate our own itineraries for ready-to-book journeys and offer customisation for tailor-made journeys. TravelOStyle works directly with on-ground operators, accommodation partners, and local guides to create experiences that reflect our own standards. When you book with us, you’re working with people who know what they’ve put together and how to execute it.",
      },
      {
        question: "Where is TravelOStyle based out of? Where do you operate?",
        // TODO: add the full address once confirmed (content doc: "ask Rohan").
        answer:
          "TravelOStyle is based in the United States. We design journeys across Europe, North Africa & the Middle East, East Africa, South & Southeast Asia, East Asia, Central Asia, the Americas, and Oceania. If you’re looking for something in a region not listed here, reach out – our network extends further than what’s on the website. We might be able to figure it out for you.",
        defaultOpen: true,
      },
    ],
  },
  {
    title: "Booking & Payment",
    items: [
      {
        question: "How do I book a journey with TravelOStyle?",
        answer:
          "We offer two kinds of journeys – ready-to-book journeys (group & private) and tailor-made journeys. For ready-to-book group journeys, you can reserve your spot through the website – select your journey, date, confirm your group and we’ll reach out to you for the next booking steps. For private & tailor-made journeys, the process tends to begin with a conversation with a TravelOStyle advisor and you’ll be guided from there.",
      },
      {
        question: "How far in advance should I book?",
        answer:
          "This depends on the journey and time of the year. Popular itineraries and peak-season departures can fill up quickly; so if you have a specific date in mind, earlier is always better. We usually also have Early Bird Offers for group trips, so keep a look out for those! That said, TravelOStyle will always tell you honestly what’s available and what the best options are for your timeline, even if you’re booking closer to your intended travel date.",
      },
      {
        question: "What Payment Methods Does TravelOStyle Accept?",
        // TODO: list the accepted payment methods once confirmed (content doc:
        // "ask Rohan for all accepted payment methods").
        answer:
          "All pricing on our website is shown in US Dollars. Reach out to our TravelOStyle advisors for specific payment schedule details on your booking.",
      },
      {
        question: "Is a deposit required?",
        answer:
          "Yes. Regardless of the type of journey you take with us, a deposit is typically required to confirm your booking. The number of instalments varies depending on the journey you’ve selected. Most have two instalments – an advance deposit to book your trip with the balance due closer to your departure date. TravelOStyle will outline the specific payment schedule clearly before you commit, no ambiguity and no surprises.",
        defaultOpen: true,
      },
      {
        question: "Can I use a discount or promo code?",
        answer:
          "We currently do not follow a coupon or a promotional code system. All discounts, wherever applicable, are clearly mentioned on our itineraries, throughout the website. For any further information regarding pricing, seasonal discounts or offers, you may directly ask our TravelOStyle advisors.",
      },
    ],
  },
  {
    title: "Journeys & Itineraries",
    items: [
      {
        question: "What’s the difference between a group, private and tailor-made journey?",
        answer:
          "Most of our ready-to-book journeys are designed for group departures. These are set itineraries with fixed departures where you join a small group as part of the journey. The routes are established, the logistics taken care of and on-ground operations managed by a tour director. The same ready-to-book journeys can also be customised for private journeys – where we offer you more flexibility around how you travel, what places you see, where you stay and who you travel with. Finally, tailor-made journeys are built from scratch, around you – your preferences, your budget, your timelines. Request a call back from our TravelOStyle advisors to understand which option makes the most sense for how you like to travel.",
      },
      {
        question: "Can I customize a ready-to-book itinerary?",
        answer:
          "To a degree, yes. All our group ready-to-book journeys are customisable for private journeys. TravelOStyle offers trip add-ons for most journeys – extra days, additional locations, or specific experiences that can be folded in. For more significant changes, a tailor-made journey is usually a better route. Talk to our travel advisor and we’ll work out the best approach.",
      },
      {
        question: "How are your itineraries designed?",
        answer:
          "TravelOStyle itineraries are built around what we know actually works, not just what looks appealing on paper. We work with vetted on-ground operators, source accommodation we’ve reviewed ourselves, and think carefully about pacing, cultural depth, and the kind of moments that make a journey feel worth taking. We believe travel should give something back and our itineraries are designed around this goal.",
      },
      {
        question: "What happens if the itinerary changes while I’m on the journey?",
        answer:
          "Travel can occasionally be unpredictable. We don’t intend to pretend otherwise. If something does change on the ground, our team is available to handle it, explain it clearly, and find the best available alternative for you. Our itineraries often have contingency built into their planning. In case of any disruptions, we ensure that things are managed smoothly.",
        defaultOpen: true,
      },
      {
        question: "Do you offer any journeys suitable for Solo Travelers?",
        answer:
          "Absolutely. Travel O’ Style’s group journeys are well suited for solo travellers, you get the social experience of travelling with others, without the logistical challenge of organising a group yourself. If you’d prefer something more private, our tailor-made service works for solo travellers too. Tell us what you’re after and we’ll design accordingly.",
      },
      {
        question: "Do you offer journeys for families with children?",
        answer:
          "Yes. TravelOStyle design journeys for families across different ages and travel styles. If you’re traveling with young children, we’ll be upfront about which itineraries are genuinely child-friendly and which require a pace or level of activity that might suit younger travellers. Child and infant pricing is listed where applicable on Ready-to-Book journeys.",
      },
    ],
  },
  {
    title: "Inclusions & What to Expect",
    items: [
      {
        question: "What is typically included in a TravelOStyle Journey?",
        answer:
          "Standard inclusions across TravelOStyle journeys are: accommodation, meals, all on-ground transport and transfers, guides, entrance fees, and curated experience – all as listed per your specific itinerary; along with arrival pick-up and departure drop-off. All our itineraries list inclusions and exclusions clearly, so you know exactly what’s covered before you book.",
      },
      {
        question: "What is not included?",
        answer:
          "International and domestic flights, travel insurance, personal expenses, and visa application fees are not included in TravelOStyle’s journey pricing. We’ll point you toward the right resources for each of these, and our advisors can answer questions about any of them.",
      },
      {
        question: "Do I need travel insurance?",
        answer:
          "Yes, and TravelOStyle strongly recommends purchasing comprehensive travel insurance before your departure. You can get an instant quote online from our recommended insurance partner, but the choice is yours. We’d rather have this conversation before you travel than after something goes wrong.",
        link: { href: TRAVEL_INSURANCE_URL, label: "Get a travel insurance quote →" },
      },
      {
        question: "Do you help with VISA applications?",
        answer:
          "TravelOStyle provides visa requirement information for all destinations and links you to relevant government resources. We also offer assistance with your visa applications – ask your advisor about this when you enquire or book.",
        defaultOpen: true,
      },
      {
        question: "What if I have dietary requirements or accessibility needs?",
        answer:
          "Please tell us. TravelOStyle takes practical requirements seriously. It’s always better to know early so that we can plan accordingly rather than discover mid-journey that something hasn’t been accounted for. Share your dietary needs, mobility considerations, or anything else relevant when you enquire – we’ll factor it into your journey.",
      },
    ],
  },
  {
    title: "Cancellations & Changes",
    items: [
      {
        question: "What is TravelOStyle’s cancellation policy?",
        answer:
          "Cancellation policies vary by journey and are outlined clearly on each individual itinerary page. As a general guide, cancellations made further from the departure date typically attract a lower penalty than those made close to travel. Travel O’ Style’s advisors will walk you through the specific policy for your journey before you confirm your booking.",
      },
      {
        question: "What if I need to change my travel dates after booking?",
        answer:
          "Date changes are handled on a case-by-case basis, depending on the journey and how close to departure you are. Contact Travel O’ Style’s team as early as possible if your plans change. The sooner we know, the more options we’ll have available.",
      },
      {
        question: "What happens if TravelOStyle needs to change or cancel a journey?",
        answer:
          "In the rare event that Travel O’ Style needs to change or cancel a journey on our end, due to circumstances beyond our control or operational reasons, we will inform you as early as possible. We’ll explain the situation clearly, and work with you on the best available resolution. This may include an alternative departure, a journey credit, or a refund, depending on the circumstances.",
      },
    ],
  },
  {
    title: "getting in Touch",
    items: [
      {
        question: "How do I contact TravelOStyle?",
        answer:
          "You can reach out to our team through the Contact forms on our website, via WhatsApp, or by calling us directly on +1773 896 0123, during business hours. We try to respond to all enquiries promptly. If there’s a delay, we’ll let you know.",
      },
      {
        question: "When are your travel advisors available?",
        // TODO: the site header says "open 10am-7pm CST"; confirm which is right.
        answer:
          "TravelOStyle advisors are available between 7am-10pm CST. For urgent queries during a journey, on-ground support contacts will be shared with you in your pre-departure documents.",
      },
      {
        question: "I have a question that isn’t answered here. What should I do?",
        // TODO: confirm the final business number (see above).
        answer:
          "No worries! Reach out to TravelOStyle directly by emailing us on info@travelostyle.com or call us on (773) 983-8067.",
      },
    ],
  },
];
