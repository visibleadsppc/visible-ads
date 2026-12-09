export const GOOGLE_PLACE_URL = "https://www.google.com/maps/place/Visible+Ads/data=!4m2!3m1!1s0x0:0xc19421e998217581";
export const GOOGLE_REVIEWS_URL = "https://maps.app.goo.gl/ieVbkMWEXtJRzp3U8";
export const TRUSTPILOT_URL = "https://www.trustpilot.com/review/visible-ads.com";

// Checked live on Google Maps, 9 Dec 2026: 5.0 from 10 reviews. Update both numbers together.
export const GOOGLE_RATING = "5.0";
export const GOOGLE_REVIEW_COUNT = 10;

export interface Review {
  name: string;
  company: string;
  text: string;
  source: "Google" | "Google and Trustpilot";
}

// Verbatim from the Google Business Profile (Gavin Bradley's also on Trustpilot). Named with the clients' agreement (Boh, 9 Dec 2026).
export const featuredReviews: Review[] = [
  {
    name: "Gavin Bradley",
    company: "Founder & Managing Director, Yo-Yo OFFICE Ltd",
    text: "Boh and Joe at Visible Ads have been a genuine asset to Yo-Yo OFFICE. They understand that paid advertising should drive profit, not just clicks, and they apply that discipline across both our direct-to-consumer and trade channels.",
    source: "Google and Trustpilot",
  },
  {
    name: "Kana Yamamoto",
    company: "Japan Centre",
    text: "Since moving our Google Ads management to Visible Ads, our ROAS has improved significantly, increasing from 634.55% to 1,026.56% within five months. They are reliable, proactive, and trusted business partners.",
    source: "Google",
  },
  {
    name: "Claudia Hawkins",
    company: "Kingston CoWork",
    text: "Boh and his team at Visible Ads have been running the SEO and local PPC ads for my coworking space for several years, and have generated lots of business. They are very responsive, professional and honest, highly recommended.",
    source: "Google",
  },
];

export const reviewSchema = featuredReviews.map((r) => ({
  "@type": "Review",
  "author": { "@type": "Person", "name": r.name },
  "reviewRating": { "@type": "Rating", "ratingValue": "5", "bestRating": "5", "worstRating": "1" },
  "reviewBody": r.text,
}));
