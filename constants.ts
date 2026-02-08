import { Wrench, Car, Battery, Droplet, Truck, Activity, Phone, MapPin, Clock } from 'lucide-react';

export const BUSINESS_DETAILS = {
  name: "Madina Automobile",
  address: "Salamabad, Uri, Jammu and Kashmir – 193123",
  phone: "+919622232306",
  phoneDisplay: "+91 96222 32306",
  mapUrl: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3293.668586461876!2d74.0384!3d34.0865!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x38e0291000000001%3A0x0!2sSalamabad%2C%20Uri!5e0!3m2!1sen!2sin!4v1600000000000!5m2!1sen!2sin", // Approximate embed for Uri/Salamabad
  rating: 5.0,
  reviewCount: 1, // Based on "Good car hakeem"
};

export const SERVICES_LIST = [
  {
    title: "Car & Bike General Repair",
    description: "Complete repair solutions for all vehicle types. Reliable handling for daily commuters.",
    icon: Wrench,
  },
  {
    title: "Engine Diagnosis & Repair",
    description: "Expert diagnostics to fix engine noises, overheating, and performance issues.",
    icon: Activity,
  },
  {
    title: "Brake & Clutch Repair",
    description: "Essential safety checks and replacements for worn-out brakes and clutches.",
    icon: Car,
  },
  {
    title: "Battery Check & Replacement",
    description: "Quick battery health checks and replacements to prevent starting trouble.",
    icon: Battery,
  },
  {
    title: "Oil Change & Servicing",
    description: "Regular maintenance to keep your engine running smoothly and efficiently.",
    icon: Droplet,
  },
  {
    title: "24/7 Roadside Assistance",
    description: "Emergency breakdown support in Uri, Salamabad, and nearby regions.",
    icon: Truck,
  },
];

export const NAV_LINKS = [
  { name: "Home", href: "#home" },
  { name: "Services", href: "#services" },
  { name: "About Us", href: "#about" },
  { name: "Reviews", href: "#reviews" },
  { name: "Contact", href: "#contact" },
];