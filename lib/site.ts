export const siteConfig = {
  name: "Fabulous Hajja Enterprise",
  shortName: "Fabulous Hajja",
  title: "Fabulous Hajja Enterprise | Kilishi, Foodstuffs & More",
  description:
    "Shop premium Nigerian kilishi, clothing materials, foodstuffs, furniture and healthy livestock from Fabulous Hajja Enterprise in Abuja, with nationwide delivery.",
  email: "hauwafabulously@gmail.com",
  phoneDisplay: "0806 830 2289",
  phoneE164: "+2348068302289",
  whatsapp: "2348068302289",
  address:
    "No. 21 Ahmed Ibrahim Lawan Crescent, off Ameyo Adadevoh Way, Jahi, Abuja, Nigeria",
};

export const getSiteUrl = () => {
  const value = process.env.NEXT_PUBLIC_SITE_URL?.trim();

  if (!value) {
    return "http://localhost:3000";
  }

  try {
    return new URL(value).origin;
  } catch {
    return "http://localhost:3000";
  }
};

export const createWhatsAppUrl = (product?: string) => {
  const message = product
    ? `Hello Fabulous Hajja Enterprise, I would like to enquire about ${product}.`
    : "Hello Fabulous Hajja Enterprise, I would like to make an enquiry.";

  return `https://wa.me/${siteConfig.whatsapp}?text=${encodeURIComponent(message)}`;
};
