import first from "@/assets/stylist-1.asset.json";
import second from "@/assets/stylist-2.asset.json";
import third from "@/assets/stylist-3.asset.json";
import fourth from "@/assets/stylist-4.asset.json";
export const services = ["All", "Cut", "Color", "Perm", "Beard"] as const;
export const barbers = [
  {
    name: "Alex Morgan",
    shop: "The Modern Barber",
    location: "Brooklyn, NY",
    services: ["Cut", "Beard"],
    rating: "4.9",
    reviews: 128,
    price: 35,
    photo: first.url,
  },
  {
    name: "Sophie Ellis",
    shop: "Studio & Strand",
    location: "Manhattan, NY",
    services: ["Cut", "Color", "Perm"],
    rating: "4.9",
    reviews: 96,
    price: 45,
    photo: second.url,
  },
  {
    name: "James Carter",
    shop: "Good People Barbershop",
    location: "Brooklyn, NY",
    services: ["Cut", "Beard"],
    rating: "4.8",
    reviews: 214,
    price: 30,
    photo: third.url,
  },
  {
    name: "Mia Chen",
    shop: "Atelier Hair Studio",
    location: "Queens, NY",
    services: ["Cut", "Color", "Perm"],
    rating: "5.0",
    reviews: 87,
    price: 40,
    photo: fourth.url,
  },
];
export function filterBarbers(query: string, service: string) {
  const q = query.trim().toLowerCase();
  return barbers.filter(
    (b) =>
      (service === "All" || b.services.includes(service)) &&
      `${b.name} ${b.shop} ${b.location} ${b.services.join(" ")}`.toLowerCase().includes(q),
  );
}
export function signupOptions(role: "customer" | "shop", origin: string) {
  return { data: { role }, emailRedirectTo: origin };
}
export function accountPresentation(role: unknown) {
  return role === "shop"
    ? {
        barber: true,
        title: "Your next chapter starts here.",
        message:
          "Your barber dashboard is coming soon — profile, services & schedule arrive in the next milestone.",
      }
    : {
        barber: false,
        title: "A great haircut is on the horizon.",
        message:
          "Barbers near you are coming soon — browse & booking arrive in the next milestone.",
      };
}
export function pageMeta(title: string, description: string) {
  return [
    { title },
    { name: "description", content: description },
    { property: "og:title", content: title },
    { property: "og:description", content: description },
    { property: "og:type", content: "website" },
    { name: "twitter:card", content: "summary_large_image" },
  ];
}
