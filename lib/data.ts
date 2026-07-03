// ---------------------------------------------------------------
// Central content store — edit copy, images and lists in one place
// ---------------------------------------------------------------
import {
  Home, Building2, PaintRoller, Briefcase, Layers,
  Sparkles, Droplets, Palette,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "Services", href: "#services" },
  { label: "Projects", href: "#gallery" },
  { label: "Process", href: "#process" },
  { label: "Reviews", href: "#reviews" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" },
  { label: "Contact", href: "#contact" },
];

export const SERVICES = [
  { icon: Home, title: "Interior Painting", desc: "Flawless walls and ceilings with low-VOC premium paints for homes, apartments and villas." },
  { icon: PaintRoller, title: "Exterior Painting", desc: "Weather-resistant coatings that protect and beautify facades for years." },
  { icon: Building2, title: "Commercial Painting", desc: "Large-scale painting for hotels, restaurants, warehouses and developments." },
  { icon: Briefcase, title: "Office Painting", desc: "After-hours scheduling and dust-free execution to keep your business running." },
  { icon: Layers, title: "Wall Textures", desc: "Designer textures, stucco and Venetian plaster for statement walls." },
  { icon: Sparkles, title: "Decorative Finishes", desc: "Metallics, ombré, stencils and bespoke artistic finishes." },
  { icon: Droplets, title: "Waterproof Coatings", desc: "Roof, bathroom and basement waterproofing that stops leaks at the source." },
  { icon: Palette, title: "Color Consultation", desc: "In-home consultation with digital previews before a single brush touches the wall." },
];

export const WHY_US = [
  "Licensed Professionals",
  "Premium Quality Paints",
  "Affordable Pricing",
  "On-time Completion",
  "Clean Workmanship",
  "Warranty Included",
];

export const GALLERY = [
  { src: "https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?w=900&q=80", label: "Modern Living Room" },
  { src: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?w=900&q=80", label: "Villa Exterior" },
  { src: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?w=900&q=80", label: "Luxury Interior" },
  { src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=900&q=80", label: "Feature Wall" },
  { src: "https://images.unsplash.com/photo-1497366754035-f200968a6e72?w=900&q=80", label: "Office Space" },
  { src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=900&q=80", label: "Kitchen Refresh" },
  { src: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&q=80", label: "Apartment Interior" },
  { src: "https://images.unsplash.com/photo-1600566752355-35792bedcfea?w=900&q=80", label: "Master Bedroom" },
];

export const PROCESS_STEPS = [
  { title: "Free Consultation", desc: "Tell us about your space and goals — we listen first." },
  { title: "Site Inspection", desc: "We assess surfaces, measure areas and give a fixed quote." },
  { title: "Color Selection", desc: "Our consultants help you choose the perfect palette." },
  { title: "Surface Preparation", desc: "Filling, sanding, priming and full furniture protection." },
  { title: "Professional Painting", desc: "Skilled crews apply premium paints with precision." },
  { title: "Final Inspection", desc: "A joint walkthrough — we don't leave until you're delighted." },
];

export const REVIEWS = [
  { name: "Priya Raman", role: "Homeowner", rating: 5, photo: "https://i.pravatar.cc/96?img=47", text: "ColorCraft repainted our entire villa in five days. The crew was punctual, tidy and the finish is absolutely flawless. Best decision we made this year." },
  { name: "Daniel Fernando", role: "Hotel Manager", rating: 5, photo: "https://i.pravatar.cc/96?img=12", text: "They painted 42 hotel rooms without disturbing a single guest. Night shifts, zero smell, perfect finish. Truly professional operation." },
  { name: "Aisha Farook", role: "Apartment Owner", rating: 5, photo: "https://i.pravatar.cc/96?img=32", text: "The color consultation alone was worth it. They showed digital previews of our living room before starting — the result matched exactly." },
  { name: "Ravi Kumar", role: "Restaurant Owner", rating: 5, photo: "https://i.pravatar.cc/96?img=15", text: "Our restaurant needed a full refresh over one weekend. ColorCraft delivered on time, on budget, and customers keep complimenting the new look." },
  { name: "Sarah Jayawardena", role: "Property Developer", rating: 5, photo: "https://i.pravatar.cc/96?img=45", text: "We've used ColorCraft on three developments now. Consistent quality across hundreds of units — rare to find at this scale." },
  { name: "Mohamed Rizwan", role: "Office Manager", rating: 5, photo: "https://i.pravatar.cc/96?img=53", text: "Waterproofing plus a full office repaint. Two years later, not a single leak or peel. The warranty gave us real peace of mind." },
];

export const STATS = [
  { value: 500, suffix: "+", label: "Completed Projects" },
  { value: 150, suffix: "+", label: "Commercial Clients" },
  { value: 10, suffix: "+", label: "Years Experience" },
  { value: 98, suffix: "%", label: "Customer Satisfaction" },
];

export const BRANDS = ["Asian Paints", "Dulux", "Nippon Paint", "Jotun", "Berger", "Sherwin-Williams"];

export const PRICING = [
  {
    name: "Basic",
    tagline: "Perfect for single rooms",
    features: ["1–2 rooms", "Standard emulsion paint", "2 coats + touch-ups", "Basic surface prep", "1-year warranty"],
    highlighted: false,
  },
  {
    name: "Standard",
    tagline: "Most popular for homes",
    features: ["Full home interior", "Premium washable paints", "Complete surface preparation", "Free color consultation", "Furniture protection included", "3-year warranty"],
    highlighted: true,
  },
  {
    name: "Premium",
    tagline: "Luxury & commercial",
    features: ["Interior + exterior", "Luxury / designer finishes", "Textures & decorative work", "Waterproof coatings", "Dedicated project manager", "5-year warranty"],
    highlighted: false,
  },
];

export const FAQS = [
  { q: "How long does a typical home painting project take?", a: "A standard 3-bedroom home interior takes 4–6 days including preparation and drying time. Exteriors take 5–8 days depending on surface condition and weather. We give you a fixed timeline in writing before starting." },
  { q: "Do you provide a free quote?", a: "Yes — consultation and site inspection are completely free with no obligation. We measure your space, discuss finishes and give a detailed fixed-price quote within 24 hours." },
  { q: "What paint brands do you use?", a: "We work with Asian Paints, Dulux, Nippon Paint, Jotun, Berger and Sherwin-Williams. During consultation we recommend the best product for your budget, surface and climate." },
  { q: "Is there a warranty on your work?", a: "Every project includes a written warranty — from 1 year on Basic packages up to 5 years on Premium. It covers peeling, flaking and workmanship defects." },
  { q: "Do I need to move my furniture before you start?", a: "No. Our crew moves and covers all furniture with protective sheeting as part of every job, and returns everything to its place after final cleanup." },
  { q: "Can you paint offices or restaurants outside business hours?", a: "Absolutely. We regularly schedule night and weekend shifts for offices, restaurants and hotels so your operations are never interrupted." },
  { q: "Are your paints safe for children and pets?", a: "Yes. We use low-VOC and zero-VOC paints on request, which are safe for families and dry with minimal odor. Rooms are typically usable the same evening." },
  { q: "How do I maintain freshly painted walls?", a: "Wait 2–3 weeks before washing. After that, wipe marks gently with a soft damp cloth and mild soap. Premium washable paints we use are made to handle regular cleaning." },
  { q: "Do you handle large commercial and warehouse projects?", a: "Yes — we've completed 150+ commercial projects including hotels, warehouses and multi-unit developments, with dedicated project managers and scalable crews." },
];

export const CONTACT_INFO = {
  phone: "+94 77 123 4567",
  email: "hello@colorcraftpainting.com",
  address: "123 Main Street, Colombo 03, Sri Lanka",
  whatsapp: "94771234567",
  hours: [
    { d: "Monday – Friday", h: "8:00 AM – 6:00 PM" },
    { d: "Saturday", h: "9:00 AM – 4:00 PM" },
    { d: "Sunday", h: "Emergency only" },
  ],
};
