export const SITE = {
  name: "KABA Collection",
  url: "https://www.kabacollection.com",
  logo: "/uploads/kaba-logo-trimmed.png",
  socialImage: "/uploads/heropc.jpeg",
  instagram: "https://www.instagram.com/kaba__collection/",
  whatsapp: "https://wa.me/212619228949",
  phone: "+212619228949",
};

export const SEO_PRODUCTS = [
  {
    slug: "harmony-beige",
    collection: "Harmony",
    name: { en: "Abaya Harmony — Beige", fr: "Abaya Harmony — Beige" },
    description: {
      en: "Satin-finish beige abaya with hand-knotted buttons, designed and made to order in Morocco.",
      fr: "Abaya beige à finition satinée avec boutons noués à la main, conçue et réalisée sur commande au Maroc.",
    },
    image: "/uploads/products/harmony-beige/1.webp",
    price: 379,
  },
  {
    slug: "harmony-bleu-gris",
    collection: "Harmony",
    name: { en: "Abaya Harmony — Blue Grey", fr: "Abaya Harmony — Bleu gris" },
    description: {
      en: "Satin-finish blue-grey abaya with hand-knotted buttons, designed and made to order in Morocco.",
      fr: "Abaya bleu gris à finition satinée avec boutons noués à la main, conçue et réalisée sur commande au Maroc.",
    },
    image: "/uploads/products/harmony-bleu-gris/1.webp",
    price: 379,
  },
  {
    slug: "harmony-gris",
    collection: "Harmony",
    name: { en: "Abaya Harmony — Grey", fr: "Abaya Harmony — Gris" },
    description: {
      en: "Satin-finish grey abaya with hand-knotted buttons, designed and made to order in Morocco.",
      fr: "Abaya grise à finition satinée avec boutons noués à la main, conçue et réalisée sur commande au Maroc.",
    },
    image: "/uploads/products/harmony-gris/1.webp",
    price: 379,
  },
  {
    slug: "harmony-rose",
    collection: "Harmony",
    name: { en: "Abaya Harmony — Rose", fr: "Abaya Harmony — Rose" },
    description: {
      en: "Satin-finish rose abaya with hand-knotted buttons, designed and made to order in Morocco.",
      fr: "Abaya rose à finition satinée avec boutons noués à la main, conçue et réalisée sur commande au Maroc.",
    },
    image: "/uploads/products/harmony-rose/1.webp",
    price: 379,
  },
  {
    slug: "abaya-aura-green",
    collection: "Aura",
    name: { en: "Abaya Aura — Green", fr: "Abaya Aura — Vert" },
    description: {
      en: "Elegant green Aura abaya, designed and handcrafted to order in Morocco by KABA Collection.",
      fr: "Élégante abaya Aura verte, conçue et confectionnée sur commande au Maroc par KABA Collection.",
    },
    image: "https://gedioyeewbbszjhxtntr.supabase.co/storage/v1/object/public/product-images/abaya-aura-green/1784112348285-0.jpeg",
    price: 379,
  },
  {
    slug: "abaya-aura-burgundy",
    collection: "Aura",
    name: { en: "Abaya Aura — Burgundy", fr: "Abaya Aura — Bordeaux" },
    description: {
      en: "Elegant burgundy Aura abaya, designed and handcrafted to order in Morocco by KABA Collection.",
      fr: "Élégante abaya Aura bordeaux, conçue et confectionnée sur commande au Maroc par KABA Collection.",
    },
    image: "https://gedioyeewbbszjhxtntr.supabase.co/storage/v1/object/public/product-images/abaya-aura-burgundy/1784112452792-0.jpeg",
    price: 379,
  },
];

export const HOME_PATHS = ["/", "/about", "/new-arrivals", "/gallery"];

export function absoluteUrl(value) {
  return new URL(value, SITE.url).href;
}

export function normalizePath(path = "/") {
  if (path === "/") return path;
  return path.replace(/\/+$/, "") || "/";
}

export function getSeoMetadata(path, lang = "en") {
  const normalizedPath = normalizePath(path);
  const isFrench = lang === "fr";
  const productMatch = normalizedPath.match(/^\/product\/([\w-]+)$/);
  const product = productMatch
    ? SEO_PRODUCTS.find((item) => item.slug === productMatch[1])
    : null;

  if (product) {
    const name = product.name[lang] ?? product.name.en;
    const description = product.description[lang] ?? product.description.en;
    return {
      kind: "product",
      lang,
      title: `${name} | KABA Collection Morocco`,
      description,
      canonical: `${SITE.url}/product/${product.slug}`,
      image: absoluteUrl(product.image),
      imageAlt: name,
      robots: "index, follow, max-image-preview:large",
      product,
    };
  }

  if (HOME_PATHS.includes(normalizedPath)) {
    return {
      kind: "home",
      lang,
      title: isFrench
        ? "Abayas sur mesure fabriquées au Maroc | KABA Collection"
        : "Custom Abayas Made in Morocco | KABA Collection",
      description: isFrench
        ? "Découvrez les abayas faites main et sur mesure de KABA Collection, conçues au Maroc avec livraison gratuite partout au Maroc."
        : "Discover handmade, made-to-measure abayas by KABA Collection, designed in Morocco with free delivery across Morocco.",
      canonical: SITE.url,
      image: absoluteUrl(SITE.socialImage),
      imageAlt: isFrench
        ? "Abayas sur mesure KABA Collection fabriquées au Maroc"
        : "KABA Collection custom abayas made in Morocco",
      robots: "index, follow, max-image-preview:large",
    };
  }

  if (normalizedPath === "/cart") {
    return {
      kind: "utility",
      lang,
      title: isFrench ? "Votre panier | KABA Collection" : "Your Cart | KABA Collection",
      description: isFrench ? "Consultez votre panier KABA Collection." : "Review your KABA Collection shopping cart.",
      canonical: `${SITE.url}/cart`,
      image: absoluteUrl(SITE.socialImage),
      imageAlt: SITE.name,
      robots: "noindex, follow",
    };
  }

  if (normalizedPath === "/admin") {
    return {
      kind: "utility",
      lang,
      title: "Store Admin | KABA Collection",
      description: "KABA Collection store administration.",
      canonical: `${SITE.url}/admin`,
      image: absoluteUrl(SITE.socialImage),
      imageAlt: SITE.name,
      robots: "noindex, nofollow",
    };
  }

  return {
    kind: "not-found",
    lang,
    title: isFrench ? "Page introuvable | KABA Collection" : "Page Not Found | KABA Collection",
    description: isFrench ? "Cette page est introuvable." : "This page could not be found.",
    canonical: `${SITE.url}${normalizedPath}`,
    image: absoluteUrl(SITE.socialImage),
    imageAlt: SITE.name,
    robots: "noindex, nofollow",
  };
}

export function getStructuredData(metadata) {
  const organization = {
    "@type": "Organization",
    "@id": `${SITE.url}/#organization`,
    name: SITE.name,
    url: SITE.url,
    logo: absoluteUrl(SITE.logo),
    sameAs: [SITE.instagram],
    contactPoint: {
      "@type": "ContactPoint",
      telephone: SITE.phone,
      contactType: "customer service",
      availableLanguage: ["English", "French", "Arabic"],
      areaServed: "MA",
    },
  };

  if (metadata.kind === "product") {
    const name = metadata.product.name[metadata.lang] ?? metadata.product.name.en;
    const description = metadata.product.description[metadata.lang] ?? metadata.product.description.en;
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "Product",
          "@id": `${metadata.canonical}#product`,
          name,
          description,
          image: [metadata.image],
          sku: metadata.product.slug,
          brand: { "@id": `${SITE.url}/#organization` },
          category: `Abaya > ${metadata.product.collection}`,
          offers: {
            "@type": "Offer",
            url: metadata.canonical,
            priceCurrency: "MAD",
            price: String(metadata.product.price),
            availability: "https://schema.org/PreOrder",
            itemCondition: "https://schema.org/NewCondition",
          },
        },
        {
          "@type": "BreadcrumbList",
          itemListElement: [
            { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
            { "@type": "ListItem", position: 2, name: "New Arrivals", item: `${SITE.url}/new-arrivals` },
            { "@type": "ListItem", position: 3, name, item: metadata.canonical },
          ],
        },
      ],
    };
  }

  if (metadata.kind === "home") {
    return {
      "@context": "https://schema.org",
      "@graph": [
        organization,
        {
          "@type": "WebSite",
          "@id": `${SITE.url}/#website`,
          url: SITE.url,
          name: SITE.name,
          inLanguage: ["en", "fr"],
          publisher: { "@id": `${SITE.url}/#organization` },
        },
      ],
    };
  }

  return null;
}
