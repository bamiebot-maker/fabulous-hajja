export const categories = [
  "All",
  "Kilishi",
  "Livestock",
  "Clothing Materials",
  "Furniture",
  "Foodstuffs",
] as const;

export type ProductCategory = (typeof categories)[number];

export type Product = {
  name: string;
  category: Exclude<ProductCategory, "All">;
  description: string;
  image: string;
  alt: string;
  badge?: string;
};

export const products: Product[] = [
  {
    name: "Premium Nigerian Kilishi",
    category: "Kilishi",
    description:
      "Thinly sliced, expertly seasoned Nigerian dried meat with a rich, smoky finish—ideal for sharing, gifting and everyday enjoyment.",
    image: "/images/premium-kilishi.webp",
    alt: "Stack of richly seasoned premium Nigerian kilishi",
    badge: "Customer favourite",
  },
  {
    name: "Cattle Supply",
    category: "Livestock",
    description:
      "Healthy cattle sourced for households, celebrations and bulk requirements, with enquiries handled personally.",
    image: "/images/nigerian-livestock.webp",
    alt: "Healthy cattle, goat, sheep and ram in a green Nigerian farm paddock",
  },
  {
    name: "Goats, Rams & Sheep",
    category: "Livestock",
    description:
      "Well-kept goats, rams and sheep available for family needs, festive occasions and event supply.",
    image: "/images/nigerian-livestock.webp",
    alt: "Healthy goat, ram and sheep at a clean livestock farm",
  },
  {
    name: "Premium Clothing Materials",
    category: "Clothing Materials",
    description:
      "A versatile selection of lace, brocade, cotton prints, jacquard and quality plain fabrics for every wardrobe.",
    image: "/images/clothing-materials.webp",
    alt: "Elegant folded lace, brocade and assorted clothing materials",
    badge: "New selections",
  },
  {
    name: "Home Furniture",
    category: "Furniture",
    description:
      "Tasteful sofas, tables, chairs and practical furnishings selected to bring comfort and character to your home.",
    image: "/images/furniture-showroom.webp",
    alt: "Modern home furniture in an elegant ivory and forest-green showroom",
  },
  {
    name: "Office Furniture",
    category: "Furniture",
    description:
      "Professional desks, ergonomic chairs and workspace furniture for productive offices and business environments.",
    image: "/images/furniture-showroom.webp",
    alt: "Walnut office desk and ergonomic chair in a premium furniture showroom",
  },
  {
    name: "Rice, Beans & Garri",
    category: "Foodstuffs",
    description:
      "Everyday Nigerian staples selected for quality, including rice, beans, white garri and yellow garri.",
    image: "/images/nigerian-foodstuffs.webp",
    alt: "Bowls of Nigerian rice, beans, garri and flour on a clean counter",
  },
  {
    name: "Yam & Elubo",
    category: "Foodstuffs",
    description:
      "Wholesome yam tubers and traditional elubo for dependable household cooking and bulk food supply enquiries.",
    image: "/images/nigerian-foodstuffs.webp",
    alt: "Fresh yam tubers and Nigerian elubo flour with staple foodstuffs",
  },
];
