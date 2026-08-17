/**
 * Page-specific meta descriptions for SEO. All include First Choice Market brand.
 */
import { siteInfo } from "./contact-info";

const brand = siteInfo.companyName;
const domain = siteInfo.domain;
const tagline = siteInfo.tagline;

export const seoDescriptions = {
  home: `${brand} — ${siteInfo.hero?.headline || tagline} Shop groceries, tech, fashion, books and stationery at ${domain}.`,
  shop: `Shop at ${brand} for groceries, fresh produce, dairy, snacks, beverages, tech and home essentials.`,
  about: `About ${brand}. Your trusted neighbourhood marketplace for everyday needs, delivered across India.`,
  contact: `Contact ${brand}. Get in touch for orders, delivery and support.`,
  cart: `Your shopping cart at ${brand}. Review your items before checkout.`,
  checkout: `Secure checkout at ${brand}. Complete your order safely.`,
  wishlist: `Your wishlist at ${brand}. Save favourite items for later.`,
  faq: `Frequently asked questions about shopping with ${brand}.`,
  coupon: `Grab the best offers and coupons at ${brand}.`,
  "privacy-policy": `${brand} Privacy Policy. How we collect, use and protect your information.`,
  "cookie-policy": `${brand} Cookie Policy. How we use cookies on our website.`,
  "terms-and-conditions": `${brand} Terms and Conditions. Terms of use for our website and services.`,
  "return-policy": `${brand} Return and Refund Policy. How to return or exchange items.`,
  "mail-success": `Thank you for contacting ${brand}. We will get back to you soon.`,
  "404": `Page not found. Return to ${brand} home.`,
  "shop-category": `Browse categories at ${brand}. Groceries, electronics, fashion, books and more.`,
};

export default seoDescriptions;
