import {
  Bell,
  Bot,
  CalendarDays,
  Compass,
  CreditCard,
  Home,
  Map,
  MessageSquare,
  Plane,
  Settings,
  ShieldCheck,
  Sparkles,
  Luggage,
  User,
  WalletCards
} from "lucide-react";
import type { Destination, ItineraryDay, NavItem, Notification, Trip } from "@/types";

export const marketingNav: NavItem[] = [
  { label: "Features", href: "#features" },
  { label: "Destinations", href: "#destinations" },
  { label: "Pricing", href: "#pricing" },
  { label: "FAQ", href: "#faq" }
];

export const appNav: NavItem[] = [
  { label: "Dashboard", href: "/dashboard", icon: Home },
  { label: "Planner", href: "/planner", icon: Sparkles },
  { label: "Explore", href: "/explore", icon: Compass },
  { label: "Maps", href: "/maps", icon: Map },
  { label: "AI Chat", href: "/chat", icon: MessageSquare },
  { label: "Saved Trips", href: "/trips", icon: Luggage },
  { label: "Expenses", href: "/expenses", icon: WalletCards },
  { label: "Profile", href: "/profile", icon: User },
  { label: "Settings", href: "/settings", icon: Settings },
  { label: "Admin", href: "/admin", icon: ShieldCheck }
];

export const features = [
  { title: "AI itineraries", body: "Generate day-wise plans based on budget, pace, interests, and weather.", icon: Bot },
  { title: "Live-ready travel hub", body: "Keep trips, expenses, maps, reminders, and notes in one calm workspace.", icon: Plane },
  { title: "Smart discovery", body: "Find beaches, mountain escapes, food streets, hidden gems, and nearby essentials.", icon: Compass },
  { title: "Budget clarity", body: "Track planned and actual spend with visual summaries and progress indicators.", icon: CreditCard }
];

export const destinations: Destination[] = [
  {
    id: "bali",
    name: "Bali",
    location: "Indonesia",
    category: "Beaches",
    image: "https://images.unsplash.com/photo-1537996194471-e657df975ab4?auto=format&fit=crop&w=1200&q=80",
    rating: 4.9,
    cost: 980,
    description: "Rice terraces, surf towns, temple sunsets, and relaxed wellness retreats."
  },
  {
    id: "kyoto",
    name: "Kyoto",
    location: "Japan",
    category: "Historical",
    image: "https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&w=1200&q=80",
    rating: 4.8,
    cost: 1240,
    description: "Shrines, tea lanes, refined food, bamboo groves, and quiet ryokan stays."
  },
  {
    id: "zermatt",
    name: "Zermatt",
    location: "Switzerland",
    category: "Mountains",
    image: "https://images.unsplash.com/photo-1531366936337-7c912a4589a7?auto=format&fit=crop&w=1200&q=80",
    rating: 4.7,
    cost: 1620,
    description: "Alpine trails, scenic rail, glacier viewpoints, and cozy mountain hotels."
  },
  {
    id: "marrakech",
    name: "Marrakech",
    location: "Morocco",
    category: "Food Spots",
    image: "https://images.unsplash.com/photo-1518548419970-58e3b4079ab2?auto=format&fit=crop&w=1200&q=80",
    rating: 4.6,
    cost: 760,
    description: "Medina markets, rooftop dining, gardens, hammams, and desert day trips."
  }
];

export const trips: Trip[] = [
  {
    id: "1",
    title: "Cherry Blossom Sprint",
    destination: "Kyoto",
    dates: "Apr 8 - Apr 14, 2027",
    status: "Upcoming",
    image: destinations[1].image,
    budget: 1650
  },
  {
    id: "2",
    title: "Island Reset",
    destination: "Bali",
    dates: "Sep 2 - Sep 10, 2026",
    status: "Planning",
    image: destinations[0].image,
    budget: 1180
  },
  {
    id: "3",
    title: "Alpine Weekend",
    destination: "Zermatt",
    dates: "Jan 12 - Jan 16, 2026",
    status: "Completed",
    image: destinations[2].image,
    budget: 1890
  }
];

export const itinerary: ItineraryDay[] = [
  {
    day: 1,
    title: "Arrival and Old Town Warmup",
    morning: "Check in, drop bags, and take a gentle cafe walk.",
    afternoon: "Explore the central market, book rail passes, and save local map pins.",
    evening: "Rooftop dinner with a low-effort neighborhood stroll.",
    budget: 180
  },
  {
    day: 2,
    title: "Culture and Signature Views",
    morning: "Temple visit before crowds and guided district walk.",
    afternoon: "Local lunch, museum stop, and scenic viewpoint.",
    evening: "Street food route with AI-selected dessert stop.",
    budget: 240
  },
  {
    day: 3,
    title: "Hidden Gems and Slow Travel",
    morning: "Quiet garden, artisan lane, and tea tasting.",
    afternoon: "Short train ride to a nearby attraction.",
    evening: "Pack, notes, and sunset photography window.",
    budget: 210
  }
];

export const notifications: Notification[] = [
  { id: "n1", title: "Rain expected in Kyoto", body: "Pack a compact umbrella for day 2.", unread: true, type: "weather" },
  { id: "n2", title: "Hotel price dropped", body: "Your saved ryokan is now 14% cheaper.", unread: true, type: "offer" },
  { id: "n3", title: "Trip plan updated", body: "AI reordered attractions to reduce transit time.", unread: false, type: "trip" }
];

export const testimonials = [
  { name: "Maya", role: "Solo traveler", quote: "TripPilot turned vague ideas into a realistic plan in minutes." },
  { name: "Arjun", role: "Family planner", quote: "The budget view made our trip feel calm instead of chaotic." },
  { name: "Elena", role: "Travel creator", quote: "I use it to compare routes, save gems, and keep notes in one place." }
];

export const expenses = [
  { name: "Hotels", value: 820 },
  { name: "Food", value: 320 },
  { name: "Transport", value: 260 },
  { name: "Activities", value: 410 }
];

export const user = {
  name: "Debanshu",
  email: "traveler@trippilot.ai",
  avatar: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=300&q=80",
  homeAirport: "CCU",
  tripsPlanned: 18,
  countries: 9,
  savedPlaces: 42
};

export const stats = [
  { label: "Trips planned", value: "18", icon: CalendarDays },
  { label: "Saved places", value: "42", icon: Bell },
  { label: "Avg. savings", value: "21%", icon: WalletCards },
  { label: "AI searches", value: "328", icon: Sparkles }
];
