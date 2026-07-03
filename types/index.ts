import type { LucideIcon } from "lucide-react";

export type NavItem = {
  label: string;
  href: string;
  icon?: LucideIcon;
};

export type Destination = {
  id: string;
  name: string;
  location: string;
  category: string;
  image: string;
  rating: number;
  cost: number;
  description: string;
};

export type Trip = {
  id: string;
  title: string;
  destination: string;
  dates: string;
  status: "Upcoming" | "Completed" | "Planning";
  image: string;
  budget: number;
};

export type Notification = {
  id: string;
  title: string;
  body: string;
  unread: boolean;
  type: "weather" | "trip" | "offer" | "activity";
};

export type ItineraryDay = {
  day: number;
  title: string;
  morning: string;
  afternoon: string;
  evening: string;
  budget: number;
};
