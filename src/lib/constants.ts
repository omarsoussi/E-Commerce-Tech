export const GOVERNORATES = [
  "Tunis",
  "Ariana",
  "Ben Arous",
  "Manouba",
  "Nabeul",
  "Zaghouan",
  "Bizerte",
  "Beja",
  "Jendouba",
  "Le Kef",
  "Siliana",
  "Sousse",
  "Monastir",
  "Mahdia",
  "Sfax",
  "Kairouan",
  "Kasserine",
  "Sidi Bouzid",
  "Gabes",
  "Medenine",
  "Tataouine",
  "Gafsa",
  "Tozeur",
  "Kebili",
] as const;

export const CATEGORY_ORDER = [
  "laptops",
  "smartphones",
  "tablets",
  "monitors",
  "headphones",
  "smartwatches",
  "accessories",
  "gaming",
] as const;

export const BUSINESS_HOURS = "Mon-Sat 08:30-18:00";

export const TIER_THRESHOLDS = [
  { label: "Bronze", min: 0 },
  { label: "Silver", min: 500 },
  { label: "Gold", min: 2000 },
  { label: "Platinum", min: 5000 },
] as const;
