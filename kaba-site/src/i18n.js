import { createContext, useContext } from "react";

export const LanguageContext = createContext("en");
export const useLanguage = () => useContext(LanguageContext);

export const T = {
  en: {
    nav: {
      about: "About",
      gallery: "Gallery",
      newArrivals: "New Arrivals",
    },
    announcement: {
      text: "Handmade in Morocco · Worldwide shipping available.",
      cta: "Order Now",
    },
    hero: {
      tagline: "Moroccan Brand · Est. 2023",
      headline: "Bespoke Fashion, Made in Morocco",
      subtitle: "Every piece is designed for you, and only you — from fabric selection to the final stitch.",
      cta: "Shop Now",
      badge: "Bespoke • Handmade • Morocco • ",
    },
    trust: {
      items: [
        { title: "Handmade in Morocco", sub: "Every piece crafted by hand" },
        { title: "Made to Measure", sub: "Fit to your exact size" },
        { title: "WhatsApp Support", sub: "Real answers, real fast" },
        { title: "Secure Ordering", sub: "No payment until you're sure" },
      ],
    },
    about: {
      label: "About Us",
      heading1: "Designed for you.",
      heading2: "Made in Morocco.",
      p1: "Kaba Collection was born from a love of craftsmanship and a belief that every woman deserves clothing that fits her perfectly — in body, soul, and style.",
      p2: "We don't sell ready-made pieces. Instead, we listen to your vision and bring it to life — from the fabric selection to the final stitch, every detail is made with intention.",
      stats: [["100%", "Custom Made"], ["Morocco", "Proudly Made"], ["Est. 2023", "The Beginning"]],
    },
    arrivals: {
      label: "The Harmony Collection",
      heading: "New Arrivals",
      sub: "Freshly crafted pieces from our atelier — each one made to order in Morocco.",
      inquire: "Inquire",
      viewAll: "Request a Custom Piece",
      items: [
        { images: ["/uploads/products/harmony-beige/1.jpeg", "/uploads/products/harmony-beige/2.jpeg", "/uploads/products/harmony-beige/3.jpeg", "/uploads/products/harmony-beige/4.jpeg"], name: "Abaya Harmony — Beige", desc: "Satin-finish abaya with hand-knotted buttons.", tag: "Beige", price: "350 MAD" },
        { images: ["/uploads/products/harmony-bleu-gris/1.jpeg", "/uploads/products/harmony-bleu-gris/2.jpeg", "/uploads/products/harmony-bleu-gris/3.jpeg", "/uploads/products/harmony-bleu-gris/4.jpeg"], name: "Abaya Harmony — Blue Grey", desc: "Satin-finish abaya with hand-knotted buttons.", tag: "Blue Grey", price: "350 MAD" },
        { images: ["/uploads/products/harmony-gris/1.jpeg", "/uploads/products/harmony-gris/2.jpeg", "/uploads/products/harmony-gris/3.jpeg"], name: "Abaya Harmony — Grey", desc: "Satin-finish abaya with hand-knotted buttons.", tag: "Grey", price: "350 MAD" },
        { images: ["/uploads/products/harmony-rose/1.jpeg", "/uploads/products/harmony-rose/2.jpeg", "/uploads/products/harmony-rose/3.jpeg", "/uploads/products/harmony-rose/4.jpeg"], name: "Abaya Harmony — Rose", desc: "Satin-finish abaya with hand-knotted buttons.", tag: "Rose", price: "350 MAD" },
      ],
    },
    gallery: {
      label: "Gallery",
      heading: "The World of Kaba",
    },
    footer: {
      blurb: "Bespoke fashion made to order, crafted in Morocco with intention.",
      ctaWhatsapp: "WhatsApp Us",
      colExplore: "Explore",
      colCompany: "Company",
      colContact: "Get in Touch",
      linkAbout: "About Us",
      linkContact: "Contact",
      location: "Morocco",
      copy: "© 2026 Kaba Collection · All rights reserved",
    },
  },
  fr: {
    nav: {
      about: "À propos",
      gallery: "Galerie",
      newArrivals: "Nouveautés",
    },
    announcement: {
      text: "Fabriqué à la main au Maroc · Livraison dans le monde entier.",
      cta: "Commander",
    },
    hero: {
      tagline: "Marque Marocaine · Créée en 2023",
      headline: "Mode sur mesure, fabriquée au Maroc",
      subtitle: "Chaque pièce est conçue pour vous, et pour vous seule — de la sélection du tissu à la dernière couture.",
      cta: "Acheter maintenant",
      badge: "Sur Mesure • Fait Main • Maroc • ",
    },
    trust: {
      items: [
        { title: "Fait main au Maroc", sub: "Chaque pièce façonnée à la main" },
        { title: "Sur mesure", sub: "Ajusté à votre taille exacte" },
        { title: "Support WhatsApp", sub: "Des réponses rapides et réelles" },
        { title: "Commande sécurisée", sub: "Aucun paiement avant confirmation" },
      ],
    },
    about: {
      label: "À propos",
      heading1: "Conçu pour vous.",
      heading2: "Fabriqué au Maroc.",
      p1: "Kaba Collection est née d'un amour de l'artisanat et de la conviction que chaque femme mérite des vêtements qui lui correspondent parfaitement — dans le corps, l'âme et le style.",
      p2: "Nous ne vendons pas de pièces prêtes à porter. Au lieu de cela, nous écoutons votre vision et la concrétisons — de la sélection du tissu à la dernière couture, chaque détail est réalisé avec intention.",
      stats: [["100%", "Sur mesure"], ["Maroc", "Fabriqué avec fierté"], ["Créée en 2023", "Le début"]],
    },
    arrivals: {
      label: "La Collection Harmony",
      heading: "Nouveautés",
      sub: "Pièces fraîchement créées dans notre atelier — chacune réalisée sur mesure au Maroc.",
      inquire: "Demander",
      viewAll: "Demander une pièce sur mesure",
      items: [
        { images: ["/uploads/products/harmony-beige/1.jpeg", "/uploads/products/harmony-beige/2.jpeg", "/uploads/products/harmony-beige/3.jpeg", "/uploads/products/harmony-beige/4.jpeg"], name: "Abaya Harmony en Beige", desc: "Abaya satinée aux boutons noués à la main.", tag: "Beige", price: "350 MAD" },
        { images: ["/uploads/products/harmony-bleu-gris/1.jpeg", "/uploads/products/harmony-bleu-gris/2.jpeg", "/uploads/products/harmony-bleu-gris/3.jpeg", "/uploads/products/harmony-bleu-gris/4.jpeg"], name: "Abaya Harmony en Bleu gris", desc: "Abaya satinée aux boutons noués à la main.", tag: "Bleu gris", price: "350 MAD" },
        { images: ["/uploads/products/harmony-gris/1.jpeg", "/uploads/products/harmony-gris/2.jpeg", "/uploads/products/harmony-gris/3.jpeg"], name: "Abaya Harmony en Gris", desc: "Abaya satinée aux boutons noués à la main.", tag: "Gris", price: "350 MAD" },
        { images: ["/uploads/products/harmony-rose/1.jpeg", "/uploads/products/harmony-rose/2.jpeg", "/uploads/products/harmony-rose/3.jpeg", "/uploads/products/harmony-rose/4.jpeg"], name: "Abaya Harmony en Rose", desc: "Abaya satinée aux boutons noués à la main.", tag: "Rose", price: "350 MAD" },
      ],
    },
    gallery: {
      label: "Galerie",
      heading: "L'univers de Kaba",
    },
    footer: {
      blurb: "Mode sur mesure, fabriquée au Maroc avec intention.",
      ctaWhatsapp: "WhatsApp",
      colExplore: "Explorer",
      colCompany: "Entreprise",
      colContact: "Nous Contacter",
      linkAbout: "À propos",
      linkContact: "Contact",
      location: "Maroc",
      copy: "© 2026 Kaba Collection · Tous droits réservés",
    },
  },
};
