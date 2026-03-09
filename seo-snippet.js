// Single-file SEO snippet (CONFIG + META_DATA + LD_DATA + runtime)

(function () {
  "use strict";


  const CONFIG = {
    baseUrlFallback: "https://www.byrdsnestrvpark.com",
    googleSiteVerification: ""
  };

  // === DATA (from your previous meta-tags.js) ===
  const META_DATA = {"meta_tags_list":[{"page_url":"https://www.byrdsnestrvpark.com/","title_tag":"Byrd's Nest RV Park Hemphill | Cabins and RV spaces","meta_description":"Byrd's Nest RV Park offers RV spots, cabins, boat launch and family camping memories near Toledo Bend in Hemphill, TX. Clean showers, free WiFi and long-term RV rates."},{"page_url":"https://www.byrdsnestrvpark.com/about","title_tag":"Cabins Hemphill & RV spots | Byrd's Nest RV Park","meta_description":"Fully appointed cabins and RV spots with full hookups in Hemphill, TX. Clean showers, boat launch, bait and tackle shop, free WiFi and long-term RV rates at Byrd's Nest."},{"page_url":"https://www.byrdsnestrvpark.com/services","title_tag":"RV spots Hemphill & cabin rentals | Byrd's Nest","meta_description":"RV spots with full hookups, cabin rentals, clean showers, free WiFi, laundromat, boat launch and long-term RV rates at Byrd's Nest RV Park near Toledo Bend, Hemphill, TX."},{"page_url":"https://www.byrdsnestrvpark.com/links","title_tag":"Campground Hemphill near Toledo Bend | Byrd's Nest","meta_description":"Campground in Hemphill, TX near Toledo Bend and Sabine River Basin. Plan fishing, lake trips and family camping memories from Byrd's Nest RV Park convenient links page."},{"page_url":"https://www.byrdsnestrvpark.com/magazine","title_tag":"Toledo Bend fishing & camping | Byrd's Nest RV Park","meta_description":"Explore Toledo Bend fishing, bass fishing lodging and campground news from Byrd's Nest RV Park in Hemphill, TX. Ideas for family vacation and family camping memories."},{"page_url":"https://www.byrdsnestrvpark.com/food","title_tag":"Food near Campground Hemphill | Byrd's Nest RV Park","meta_description":"Discover local eats, shopping and services near Byrd's Nest RV Park in Hemphill, TX. Plan your Toledo Bend family vacation with nearby restaurants, stores and attractions."},{"page_url":"https://www.byrdsnestrvpark.com/book","title_tag":"Book cabins & RV spaces Hemphill | Byrd's Nest","meta_description":"Reserve cabins and RV spaces at Byrd's Nest RV Park in Hemphill, TX near Toledo Bend. Call 409-625-1901 for cabin rentals, RV spots, long-term RV rates and family getaways."}],"keywords":["Byrd's Nest RV Park","RV spots Hemphill","Cabins Hemphill","Campground Hemphill","Boat launch Hemphill","Bait and tackle shop","Clean showers RV park","Family camping memories","Free WiFi cabins","Long-term RV rates","fishing","Toledo Bend","cabin rentals","family vacation","Milam RV park","Milam cabin rental","cabin rentals near Many Louisiana","cabin rental near Pendleton Park","Cabin rental near Pendleton Park","New Sabine River Authority Park Pendleton","bass fishing lodging","marina on Toledo Bend","RV spaces","Pendleton Bridge","Cabins and RV spaces near Toledo Town"]};

  // === DATA (from your previous LD.js) ===
  const LD_DATA = {
  "@context": "https://schema.org",
  "@type": "Campground",
  "@id": "https://www.byrdsnestrvpark.com/#campground",
  "name": "Byrd's Nest RV Park & Cabins",
  "url": "https://www.byrdsnestrvpark.com/",
  "image": [
    "https://static.wixstatic.com/media/a78ae6_9ff93516f6104585bd419414ecb39aee~mv2.png/v1/fill/w_192%2Ch_192%2Clg_1%2Cusm_0.66_1.00_0.01/a78ae6_9ff93516f6104585bd419414ecb39aee%7Emv2.png",
    "https://static.wixstatic.com/media/a78ae6_1114abe405b641c6abba59f790738526~mv2.png/v1/fill/w_80,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/camping.png",
    "https://static.wixstatic.com/media/a78ae6_946e11f03eef44048c6bc8af59ba0dfa~mv2.png/v1/fill/w_80,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/fish.png",
    "https://static.wixstatic.com/media/a78ae6_b7de5c0aa5ee43e4b0e464c2c2760c05~mv2.png/v1/fill/w_80,h_80,al_c,q_85,usm_0.66_1.00_0.01,enc_avif,quality_auto/bird%20icon.png",
    "https://static.wixstatic.com/media/a78ae6_72147a37fb3a4fc3adf81e2c55b4f2bc~mv2.jpg/v1/crop/x_0,y_571,w_2736,h_2506/fill/w_484,h_443,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/20220821_152743.jpg",
    "https://static.wixstatic.com/media/a78ae6_e274d8cd11d54f019d736da74a6f118e~mv2.jpg/v1/crop/x_114,y_30,w_796,h_738/fill/w_478,h_443,al_c,q_80,usm_0.66_1.00_0.01,enc_avif,quality_auto/1-7-2012-1st-time-on-new-ramp-9-1024x768.jpg"
  ],
  "description": "Byrd's Nest RV Park & Cabins in Hemphill, Texas offers fully appointed cabins, RV spots with full hookups, boat launch with low-water lake access, covered boat slips, bait and tackle shop, free WiFi, satellite TV, laundromat, and long-term and off-season rates near Toledo Bend and the Sabine River Basin.",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "6300 State Highway 21 E.",
    "addressLocality": "Hemphill",
    "addressRegion": "TX",
    "postalCode": "75948",
    "addressCountry": "US"
  },
  "telephone": "+1-409-625-1901",
  "geo": {
    "@type": "GeoCoordinates",
    "latitude": 31.3407,
    "longitude": -93.7588
  },
  "amenityFeature": [
    {
      "@type": "LocationFeatureSpecification",
      "name": "Fully-appointed cabins",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "RV spots with full hookups",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Clean showers and restrooms",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Boat launch with low-water lake access",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Covered boat slips",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Bait and tackle shop on-site",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Free WiFi",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Satellite TV",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Laundromat",
      "value": true
    },
    {
      "@type": "LocationFeatureSpecification",
      "name": "Long-term and off-season rates available",
      "value": true
    }
  ],
  "sameAs": [],
  "makesOffer": [
    {
      "@type": "Offer",
      "name": "RV spots with full hookups",
      "description": "RV spots with 30amp and 50amp sites, pull-through sites, full hookups with on-site dump, clean showers and restrooms, free WiFi, satellite TV, and long-term and off-season rates available.",
      "itemOffered": {
        "@type": "CampSite",
        "name": "RV Spots with Full Hookups"
      }
    },
    {
      "@type": "Offer",
      "name": "Cabin rentals",
      "description": "Comfortable cabins with kitchenette, satellite TV, free WiFi, downstairs queen-sized bed and two twin beds in a loft. Non-smoking. Some with large screened-in porch. Nightly or weekly rates.",
      "itemOffered": {
        "@type": "LodgingUnit",
        "name": "Cabins"
      }
    }
  ],
  "hasMap": "https://www.google.com/maps/search/?api=1&query=Byrd%27s+Nest+RV+Park+6300+State+Highway+21+E+Hemphill+TX+75948",
  "areaServed": {
    "@type": "AdministrativeArea",
    "name": "Sabine County, Texas"
  },
  "slogan": "Find your nest at Byrd's RV Park – Camp, Fish, Explore",
  "containsPlace": [
    {
      "@type": "BoatRamp",
      "name": "Boat launch",
      "description": "Boat launch with low-water lake access for Toledo Bend and Sabine River Basin."
    },
    {
      "@type": "Store",
      "name": "Bait and Tackle Shop",
      "description": "Independently owned bait and tackle shop located on-site at Byrd's Nest RV Park."
    }
  ]
};

  /* ===== Helpers ===== */
  function clamp(str, max) {
    if (typeof str !== "string") str = String(str ?? "");
    return str.length <= max ? str : str.slice(0, Math.max(0, max - 1)) + "…";
  }

  function stripTrailingSlash(p) {
    if (!p) return "/";
    return p.length > 1 && p.endsWith("/") ? p.slice(0, -1) : p;
  }

  function normalizePathFromUrl(url) {
    try {
      const u = new URL(url);
      return stripTrailingSlash(u.pathname || "/");
    } catch {
      const m = String(url || "").match(/^https?:\/\/[^/]+(\/[^?#]*)?/i);
      return stripTrailingSlash((m && m[1]) || "/");
    }
  }

  function removeLangPrefix(pathname) {
    const m = String(pathname || "/").match(
      /^\/([a-z]{2}(?:-[A-Z]{2})?)(?=\/|$)(.*)$/
    );
    if (!m) return pathname || "/";
    const rest = stripTrailingSlash(m[2] || "/");
    return rest || "/";
  }

  function currentPagePath() {
    const path = window.location.pathname || "/";
    return stripTrailingSlash(path || "/");
  }

  function currentKeyCandidates() {
    const path = currentPagePath();
    const origin = (window.location.origin || "").replace(/\/$/, "");
    const full = origin + path;

    if (path === "/") {
      return [full, "/"];
    }

    const noLang = removeLangPrefix(path);
    return [full, path, stripTrailingSlash(path), noLang, stripTrailingSlash(noLang)];
  }

  function buildIndex(metaJson) {
    const list = (metaJson && metaJson.meta_tags_list) || [];
    const index = {};
    for (const item of list) {
      const path = normalizePathFromUrl(item.page_url);
      let origin = "";
      try {
        origin = new URL(item.page_url).origin;
      } catch {
        origin = "";
      }
      const full = origin ? origin.replace(/\/$/, "") + path : "";

      const entry = {
        title: item.title_tag || "",
        description: item.meta_description || "",
      };

      index[path] = entry;
      index[stripTrailingSlash(path)] = entry;
      if (full) index[full] = entry;
    }
    return index;
  }

  function _stripQuotes(s) {
    return String(s ?? "")
      .replace(/["'“”‘’„«»]/g, "")
      .replace(/\s+/g, " ")
      .replace(/^[\s\-–—·,;:]+|[\s\-–—·,;:]+$/g, "")
      .trim();
  }

  function normalizeKeywordsList(input, opts) {
    const { maxKeywords = 20 } = opts || {};
    if (input == null) return [];
    let items = Array.isArray(input)
      ? input.slice()
      : typeof input === "string"
      ? input.split(",")
      : [];
    const seen = new Set();
    return items
      .map(_stripQuotes)
      .filter((s) => s && s.length >= 2)
      .filter((s) => {
        const k = s.toLowerCase();
        if (seen.has(k)) return false;
        seen.add(k);
        return true;
      })
      .slice(0, maxKeywords);
  }

  function normalizeKeywords(input, opts) {
    const { maxKeywords = 20, maxLength = 280 } = opts || {};
    const list = normalizeKeywordsList(input, { maxKeywords });
    const content = list.join(", ");
    return content.length > maxLength ? content.slice(0, maxLength) : content;
  }

  function applyAltFallbacks(keywordsPool) {
    if (!Array.isArray(keywordsPool) || keywordsPool.length === 0) return;
    try {
      const images = Array.from(document.querySelectorAll("img"));
      let i = 0;
      images.forEach((img) => {
        const curAlt = (img.getAttribute("alt") || "").trim().toLowerCase();
        const shouldReplace =
          !curAlt ||
          curAlt.endsWith(".jpg") ||
          curAlt.endsWith(".png") ||
          curAlt === "image" ||
          curAlt === "img";
        if (shouldReplace) {
          img.setAttribute("alt", keywordsPool[i % keywordsPool.length]);
          i++;
        }
      });
    } catch {
      /* ignore */
    }
  }

  function optimizeImages() {
    try {
      const images = Array.from(document.querySelectorAll("img"));
      if ("IntersectionObserver" in window) {
        const io = new IntersectionObserver((entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const img = entry.target;
              io.unobserve(img);
              // hook for tracking / lazy work if needed
            }
          });
        });
        images.forEach((img, index) => {
          if (index > 0) io.observe(img);
        });
      }
    } catch (err) {
      console.error("Image optimization error:", err);
    }
  }

  function upsertMeta(nameOrProperty, content, useProperty) {
    const selector = useProperty
      ? `meta[property="${nameOrProperty}"]`
      : `meta[name="${nameOrProperty}"]`;
    let el = document.head.querySelector(selector);
    if (!el) {
      el = document.createElement("meta");
      if (useProperty) el.setAttribute("property", nameOrProperty);
      else el.setAttribute("name", nameOrProperty);
      document.head.appendChild(el);
    }
    el.setAttribute("content", content);
  }

  function upsertLink(rel, href) {
    let link = document.head.querySelector(`link[rel="${rel}"]`);
    if (!link) {
      link = document.createElement("link");
      link.setAttribute("rel", rel);
      document.head.appendChild(link);
    }
    link.setAttribute("href", href);
  }

  function injectJsonLd(ldObject) {
    if (!ldObject) return;
    try {
      const existing = Array.from(
        document.head.querySelectorAll('script[type="application/ld+json"]')
      );
      existing.forEach((el) => {
        el.parentNode.removeChild(el);
      });

      const script = document.createElement("script");
      script.type = "application/ld+json";
      script.textContent = JSON.stringify(ldObject);
      document.head.appendChild(script);
    } catch (err) {
      console.error("Error injecting JSON-LD:", err);
    }
  }

  function applyJsonLd() {
    injectJsonLd(LD_DATA);
  }

  function applySeoFromJson() {
    try {
      const metaJson = META_DATA;
      const index = buildIndex(metaJson);

      const path = currentPagePath();
      const isHome = path === "/";

      const fallbackBase =
        (CONFIG && CONFIG.baseUrlFallback) ? CONFIG.baseUrlFallback : "";
      const baseUrl = (window.location.origin || fallbackBase).replace(/\/$/, "");
      const canonicalUrl = baseUrl + path;

      const keys = currentKeyCandidates();
      let entry = null;
      for (const k of keys) {
        if (index[k]) {
          entry = index[k];
          break;
        }
      }

      if (!entry) {
        return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
      }

      const title = clamp(entry.title, 60);
      const desc = clamp(entry.description, 185);

      document.title = title;

      const metaList = [
        { type: "name", key: "description", content: desc },
        { type: "property", key: "og:url", content: canonicalUrl },
        { type: "name", key: "resource-hints", content: "preload" },
        { type: "name", key: "format-detection", content: "telephone=yes" },
        { type: "name", key: "mobile-web-app-capable", content: "yes" },
        { type: "name", key: "apple-mobile-web-app-capable", content: "yes" },
      ];

      // opcjonalnie dodaj google-site-verification, jeśli jest w CONFIG
      if (CONFIG && CONFIG.googleSiteVerification) {
        metaList.push({
          type: "name",
          key: "google-site-verification",
          content: CONFIG.googleSiteVerification
        });
      }

      if (isHome && metaJson && metaJson.keywords) {
        const kwContent = normalizeKeywords(metaJson.keywords, {
          maxKeywords: 25,
          maxLength: 512,
        });
        if (kwContent) {
          metaList.push({ type: "name", key: "keywords", content: kwContent });
        }
      }

      metaList.forEach((m) => {
        upsertMeta(m.key, m.content, m.type === "property");
      });

      upsertLink("canonical", canonicalUrl);

      return normalizeKeywordsList(metaJson.keywords, { maxKeywords: 25 });
    } catch (err) {
      console.error("Error meta settings:", err);
      return [];
    }
  }

  function initSnippetSEO() {
    const keywordsPool = applySeoFromJson();
    const path = currentPagePath();
    if (path === "/") {
      applyJsonLd();
    }
    optimizeImages();
    applyAltFallbacks(keywordsPool);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initSnippetSEO);
  } else {
    initSnippetSEO();
  }
})();
