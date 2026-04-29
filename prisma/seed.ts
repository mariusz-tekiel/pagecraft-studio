import "dotenv/config";
import { Pool } from "pg";
import { PrismaPg } from "@prisma/adapter-pg";
import { PrismaClient } from "../src/generated/prisma/client";

const pool = new Pool({ connectionString: process.env.DATABASE_URL });
const adapter = new PrismaPg(pool);
const prisma = new PrismaClient({ adapter });

const projects = [
  {
    name: "HydroFix Kielce",
    slug: "plumber-example",
    industry: "Plumber",
    description: "Fast plumbing repairs in Kielce and surrounding areas. Available 24/7 for emergencies.",
    city: "Kielce",
    phone: "+48 789 123 456",
    email: "contact@hydrofix.pl",
    headline: "Professional Plumbing Services in Kielce",
    subheadline: "Fast, reliable and affordable repairs for homes and businesses.",
    ctaText: "Call Now",
    ctaLink: "tel:+48789123456",
    primaryColor: "blue",
    style: "modern",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: false, contact: true },
    services: [
      { title: "Emergency Repairs", description: "Fast help with burst pipes, leaks and blocked drains. Available 24/7.", order: 0 },
      { title: "Pipe Installation", description: "New pipe systems for homes, offices and commercial properties.", order: 1 },
      { title: "Bathroom Plumbing", description: "Complete bathroom installations and renovations.", order: 2 },
      { title: "Drain Cleaning", description: "Professional unblocking of drains, toilets and sinks.", order: 3 },
      { title: "Heating Systems", description: "Installation and maintenance of central heating and boilers.", order: 4 },
    ],
    testimonials: [
      { author: "Anna K.", content: "Arrived within an hour of calling. Fixed our burst pipe quickly and professionally. Highly recommended!", rating: 5, order: 0 },
      { author: "Marek W.", content: "Great service, fair pricing and very friendly team. Will use again.", rating: 5, order: 1 },
      { author: "Joanna P.", content: "Fixed a problem that two other plumbers couldn't solve. Excellent work!", rating: 5, order: 2 },
    ],
  },
  {
    name: "SmilePro Dental",
    slug: "dentist-example",
    industry: "Dentist",
    description: "Modern dental clinic offering comprehensive care for the whole family in a comfortable, stress-free environment.",
    city: "Warsaw",
    phone: "+48 22 555 0100",
    email: "info@smilepro.pl",
    headline: "Your Smile Deserves the Best Care",
    subheadline: "Modern dentistry with gentle techniques and the latest technology.",
    ctaText: "Book Appointment",
    ctaLink: "tel:+48225550100",
    primaryColor: "green",
    style: "elegant",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: true, contact: true },
    services: [
      { title: "General Check-ups", description: "Regular dental examinations and professional cleaning.", order: 0 },
      { title: "Teeth Whitening", description: "Professional whitening treatments for a brighter smile.", order: 1 },
      { title: "Orthodontics", description: "Braces and invisible aligners for straighter teeth.", order: 2 },
      { title: "Dental Implants", description: "Permanent tooth replacement solutions.", order: 3 },
      { title: "Emergency Dental Care", description: "Same-day appointments for dental emergencies.", order: 4 },
    ],
    testimonials: [
      { author: "Karolina M.", content: "The most relaxing dental experience I have ever had. Wonderful staff and modern equipment.", rating: 5, order: 0 },
      { author: "Piotr S.", content: "My teeth whitening results are amazing. Very happy with the outcome.", rating: 5, order: 1 },
      { author: "Ewa B.", content: "Finally found a dentist I am not scared of! Very gentle and professional.", rating: 5, order: 2 },
    ],
  },
  {
    name: "Glam Beauty Studio",
    slug: "beauty-salon-example",
    industry: "Beauty Salon",
    description: "Premium beauty salon offering a full range of treatments to make you look and feel your best.",
    city: "Kraków",
    phone: "+48 12 345 6789",
    email: "hello@glambeauty.pl",
    headline: "Feel Beautiful, Feel Confident",
    subheadline: "Expert treatments in a luxurious and welcoming atmosphere.",
    ctaText: "Book Your Visit",
    ctaLink: "tel:+48123456789",
    primaryColor: "purple",
    style: "elegant",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: false, contact: true },
    services: [
      { title: "Hair Styling", description: "Cuts, colours, highlights and treatments by expert stylists.", order: 0 },
      { title: "Manicure & Pedicure", description: "Classic and gel nails with top-quality products.", order: 1 },
      { title: "Facial Treatments", description: "Deep cleansing, anti-ageing and brightening facials.", order: 2 },
      { title: "Eyebrow & Lash", description: "Brow shaping, tinting, lash extensions and lifts.", order: 3 },
      { title: "Massage Therapy", description: "Relaxing full-body and targeted massages.", order: 4 },
    ],
    testimonials: [
      { author: "Natalia R.", content: "My hair has never looked better! The team is so talented and the salon is gorgeous.", rating: 5, order: 0 },
      { author: "Magdalena T.", content: "I come here every month for my nails. Perfect results every time.", rating: 5, order: 1 },
      { author: "Zofia K.", content: "The facial treatment was amazing. My skin looks years younger!", rating: 5, order: 2 },
    ],
  },
  {
    name: "FitForce Training",
    slug: "trainer-example",
    industry: "Personal Trainer",
    description: "Certified personal training tailored to your goals. Whether you want to lose weight, build muscle or improve fitness.",
    city: "Wrocław",
    phone: "+48 601 234 567",
    email: "coach@fitforce.pl",
    headline: "Transform Your Body, Transform Your Life",
    subheadline: "Personal training programs designed for real, lasting results.",
    ctaText: "Start Training",
    ctaLink: "tel:+48601234567",
    primaryColor: "orange",
    style: "dynamic",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: false, contact: true },
    services: [
      { title: "1-on-1 Personal Training", description: "Fully personalised sessions focused on your specific goals.", order: 0 },
      { title: "Weight Loss Program", description: "Structured plan combining training and nutrition guidance.", order: 1 },
      { title: "Strength & Muscle Building", description: "Progressive overload programs for maximum gains.", order: 2 },
      { title: "Online Coaching", description: "Remote training plans with video check-ins and feedback.", order: 3 },
    ],
    testimonials: [
      { author: "Tomasz D.", content: "Lost 15kg in 4 months with this program. Best investment I have ever made.", rating: 5, order: 0 },
      { author: "Alicja W.", content: "The online coaching is fantastic. Results better than working with a trainer in person!", rating: 5, order: 1 },
      { author: "Rafał N.", content: "Gained serious muscle and my confidence is through the roof. Highly recommend!", rating: 5, order: 2 },
    ],
  },
  {
    name: "BuildRight Renovation",
    slug: "renovation-example",
    industry: "Renovation",
    description: "Complete home renovation services — from kitchens and bathrooms to full property refurbishments.",
    city: "Gdańsk",
    phone: "+48 58 765 4321",
    email: "info@buildright.pl",
    headline: "Your Dream Home Starts Here",
    subheadline: "Quality renovations delivered on time and on budget.",
    ctaText: "Get Free Quote",
    ctaLink: "tel:+48587654321",
    primaryColor: "black",
    style: "modern",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: true, contact: true },
    services: [
      { title: "Kitchen Renovation", description: "Complete kitchen redesigns with custom cabinets and worktops.", order: 0 },
      { title: "Bathroom Remodelling", description: "Luxury bathroom transformations from design to completion.", order: 1 },
      { title: "Full Property Refurbishment", description: "End-to-end renovation of apartments and houses.", order: 2 },
      { title: "Painting & Decorating", description: "Interior and exterior painting with premium materials.", order: 3 },
      { title: "Flooring Installation", description: "Tiles, hardwood, laminate and vinyl fitting.", order: 4 },
    ],
    testimonials: [
      { author: "Krzysztof L.", content: "Completely transformed our kitchen. The quality of work is exceptional.", rating: 5, order: 0 },
      { author: "Barbara M.", content: "Our bathroom renovation was completed on time and within budget. Brilliant team.", rating: 5, order: 1 },
      { author: "Wojciech P.", content: "Professional, tidy and incredibly skilled. Would not go anywhere else.", rating: 5, order: 2 },
    ],
  },
  {
    name: "LensArt Photography",
    slug: "photographer-example",
    industry: "Photographer",
    description: "Professional photography for weddings, portraits, corporate events and commercial projects.",
    city: "Poznań",
    phone: "+48 61 987 6543",
    email: "hello@lensart.pl",
    headline: "Capturing Your Most Precious Moments",
    subheadline: "Professional photography that tells your story beautifully.",
    ctaText: "Book a Shoot",
    ctaLink: "tel:+48619876543",
    primaryColor: "black",
    style: "minimal",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: false, contact: true },
    services: [
      { title: "Wedding Photography", description: "Full-day coverage of your special day with an artistic touch.", order: 0 },
      { title: "Portrait Sessions", description: "Individual and family portraits in studio or on location.", order: 1 },
      { title: "Corporate Photography", description: "Headshots, events and product photography for businesses.", order: 2 },
      { title: "Newborn & Family", description: "Beautiful lifestyle photography of your growing family.", order: 3 },
    ],
    testimonials: [
      { author: "Agnieszka & Paweł", content: "Our wedding photos are absolutely stunning. We cry every time we look at them.", rating: 5, order: 0 },
      { author: "Marta S.", content: "The family session was so relaxed and fun. The photos turned out beautifully.", rating: 5, order: 1 },
      { author: "Firma TechPol", content: "Outstanding corporate headshots. Our team looks amazing on the website.", rating: 5, order: 2 },
    ],
  },
  {
    name: "La Bella Cucina",
    slug: "restaurant-example",
    industry: "Restaurant",
    description: "Authentic Italian cuisine made with imported ingredients and traditional recipes passed down through generations.",
    city: "Łódź",
    phone: "+48 42 123 9876",
    email: "reservations@labellacucina.pl",
    headline: "Authentic Italian Cuisine in the Heart of Łódź",
    subheadline: "Fresh ingredients, family recipes and a warm atmosphere you will love.",
    ctaText: "Reserve a Table",
    ctaLink: "tel:+48421239876",
    primaryColor: "red",
    style: "elegant",
    sections: { hero: true, about: true, services: true, whyUs: true, testimonials: true, faq: false, contact: true },
    services: [
      { title: "À la Carte Dining", description: "Our full menu of Italian classics and seasonal specials.", order: 0 },
      { title: "Private Events", description: "Exclusive venue hire for birthdays, anniversaries and corporate dinners.", order: 1 },
      { title: "Business Lunches", description: "Set menus for corporate clients with quick, quality service.", order: 2 },
      { title: "Catering", description: "Off-site catering for events of any size.", order: 3 },
    ],
    testimonials: [
      { author: "Dominika W.", content: "The best Italian food outside of Italy. The pasta is made fresh every day and it shows!", rating: 5, order: 0 },
      { author: "Łukasz R.", content: "Celebrated our anniversary here. Perfect food, perfect atmosphere. We will be back.", rating: 5, order: 1 },
      { author: "Firma Consulting Group", content: "Organised our company dinner here. Faultless service and incredible food.", rating: 5, order: 2 },
    ],
  },
];

async function main() {
  console.log("Seeding demo projects...");

  for (const { services, testimonials, ...projectData } of projects) {
    const existing = await prisma.project.findUnique({
      where: { slug: projectData.slug },
    });

    if (existing) {
      console.log(`  Skipping "${projectData.name}" (already exists)`);
      continue;
    }

    await prisma.project.create({
      data: {
        ...projectData,
        services: { create: services },
        testimonials: { create: testimonials },
      },
    });

    console.log(`  Created "${projectData.name}"`);
  }

  console.log("Seeding complete.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(() => prisma.$disconnect());
