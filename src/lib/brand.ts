// Brand config — hydrated at scaffold time by build_site.py from
// plan-input.json and the client record. All {{TOKENS}} are replaced
// by the scaffold step; this file should not be hand-edited after that.

export const brand = {
  slug: "firedex-butler",
  displayName: "FireDEX Butler",
  shortName: "FireDEX",
  legalName: "FireDEX Butler, Inc.",
  // Registered DBA / trade name — filled by rename_site_sync.py the moment
  // the state approves the client's DBA filing (empty until then). When set,
  // the footer carries the "[legal] doing business as [DBA]" line and schema
  // declares it as the business name, so Google/BrightLocal find the new
  // name corroborated on the site before and during the GBP rename.
  dbaName: "",
  // THE BUSINESS NAME every name block prints (Santino 2026-12-06,
  // scripts/site_name_match.py): Google's public name for the main profile,
  // or the full new name once the rename switched the site. Read through
  // src/lib/siteName.ts googleNameOr(). Empty = each block's older field.
  googleName: "FireDEX Butler",
  domain: "firedex.net",
  canonicalUrl: "https://firedex.net",
  phone: "(724) 452-7400",
  phoneRaw: "+17244527400",
  hideMobileHeaderCall: false,
  // Sitewide call-tracking number (2026-08-24). When BOTH fields are set,
  // a tiny inline script in BaseLayout swaps every visible phone mention
  // and tel: link to this number AFTER the page renders. The HTML source,
  // the JSON-LD in schema.ts, and anything crawlers/citation-checkers read
  // keep the canonical NAP number above — humans dial the tracked line,
  // Google sees consistent NAP. Empty = feature off (default at scaffold;
  // filled by the call-tracking provisioning step).
  trackingPhone: "(724) 623-2137",
  trackingPhoneRaw: "+17246232137",
  email: "mail@firedex.net",
  hours: "24/7",
  // AVAILABILITY 24/7 (Santino 2026-11-21, scripts/availability.py): calls are
  // answered 24/7 (the AI receptionist), every trade, default true; false only
  // when the client said not to. Separate from the emergency-SERVICE rule
  // (emergency_policy.py, the `hours` gate above). openingHoursSpec = the
  // schema hours (scripts/schema_hours.py): 24/7 when available, else the
  // real Google hours, else none.
  available247: true,
  openingHoursSpec: [{"days": ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"], "opens": "00:00", "closes": "23:59"}] as { days: string[]; opens: string; closes: string }[],
  foundedYear: "1981",
  primaryCity: "Cranberry Township",
  primaryState: "PA",
  // SERVICE REGION (Santino 2026-11-19): multi-metro clients name the region
  // on every region-wide surface (see src/lib/region.ts); city pages and the
  // address/NAP keep the city. Empty = one-metro client, city wording.
  serviceRegion: "Cranberry Township, PA & Greater Pittsburgh",
  serviceRegionDetail: "Butler, Beaver, and Allegheny counties: Mars, Zelienople, Wexford, Monaca, Aliquippa",
  // primaryCity/primaryState = the #1 MARKETING city (headlines, coverage
  // copy). addressCity/addressState = where the business PHYSICALLY is.
  // They are usually the same and often diverge (DISS: Farrell PA office,
  // Youngstown OH target) — only the address pair may go in a PostalAddress.
  addressCity: "Cranberry Township",
  addressState: "PA",
  streetAddress: "9133 Marshall Rd",
  postalCode: "16066",
  lat: "40.7099",
  lng: "-80.1061",
  placeId: "ChIJ4zqdqGF9NIgR0zyEf6VVd80",
  googleCid: "14805396469301132499",
  imagesBase: "https://images.firedex.net",
  googleMapsApiKey: "AIzaSyDrYnSuDu-hFvKHEcQCjwb-zsMebInPneU",
  // Analytics — set post-scaffold (scripts/analytics_set.py / create_ga4.py); no-op if empty
  ga4MeasurementId: "G-65LP4WBQWM",
  clarityProjectId: "",
  logoUrl: "/images/logo.png",
  licenseNumbers: ["PA001913"] as string[],
  licenseAuthority: "Pennsylvania Attorney General: Home Improvement Contractor Registration",
  // State license-verification page — the footer links the license number here.
  licenseLookupUrl: "https://hicsearch.attorneygeneral.gov/",
  licenseType: "",
  // Operator-confirmed "licensed & insured" attestation from plan-input.json —
  // lets the TrustStrip show the badge before a license number is on file.
  licensedInsuredAttested: false as boolean,
  certifications: [] as string[],
  trustBadges: [] as string[],
  jobPhotos: ["https://nyscciinkhlutvqkgyvq.supabase.co/storage/v1/object/public/branding/CO-1783443032282/job-photos/posted/r1793647988_gbp-AF1QipOuCSG-4JyvlzZEmmj2mip6y9x8NVzyvCkYnRQ2.jpg"] as string[],
  sameAsUrls: ["https://www.google.com/maps?cid=14805396469301132499", "https://www.linkedin.com/in/cathi-olinger-82523515", "https://acrirlty.com/provider/firedex-butler/", "https://www.yelp.com/biz/firedex-of-butler-evans-city-2", "https://www.bbb.org/us/pa/cranberry-twp/profile/building-restoration/firedex-of-butler-inc-0141-12002805", "https://www.homeadvisor.com/rated.FiredexofButlerInc.22614897.html", "https://www.facebook.com/FireDex/", "https://www.houzz.com/professionals/general-contractors/firedex-of-butler-inc-pfvwus-pf~26200651"] as string[],
  credentials: [{"name": "Contractor License", "kind": "license", "number": "PA001913", "authority": "Pennsylvania Attorney General: Home Improvement Contractor Registration", "state": "PA", "url": "https://hicsearch.attorneygeneral.gov/", "holder": "company"}] as { name: string; kind: string; number?: string; authority?: string; url?: string; since?: string; state?: string; holder?: string; course?: string }[],
  credentialsLine: [{"text": "Licensed in PA (#PA001913)"}] as { text: string; url?: string }[],
  // GBP rating fields — synced from the live Google Business Profile by
  // scripts/sync_brand_reviews.py; never hand-edited (real ratings only).
  gbpRatingValue: "3.7",
  gbpReviewCount: "13",
  gbpReviews: [
    { author: "Sue", rating: 5, text: "I had a great experience with FireDEX. They were great to work with. Quick to get me a quote and to schedule the repairs. The job they did turned out fantastic and I would call them again if the need arises. Hands Down Solid 5 Star!!", when: "August 2025" },
    { author: "Jim", rating: 5, text: "Good company, their work speaks for itself,their team of professionals are friendly and knowledgeable.", when: "September 2023" },
    { author: "Matt", rating: 5, text: "FireDex of Butler has always been there when I needed them. From restoration to construction, they have professionally performed several jobs for me. I would highly recommend this company for their service, expertise, and value.", when: "April 2020" },
    { author: "Michael", rating: 5, text: "Big stone job underway when the mason crew discovered one of the biggest components of the job - our chimney - was decayed and structurally to weak to support the additional weight of stone veneer. Time is money and our stone masons needed to keep working. Fire Dex of Butler came in and…", when: "April 2019" },
  ] as { author: string; rating: number; text: string; when: string }[],
  tagline: "Water • Fire • Storm Restoration: 24/7 emergency response across Cranberry Township, Butler County and the Pittsburgh North suburbs since 1981.",
  ctaLabel: "24/7 Emergency Line",
  // Vertical trade-identity copy — resolved at scaffold time from
  // templates/{vertical}/vertical-tokens.json (see scripts/verticals.py).
  // Components must use these instead of hardcoding a trade phrase.
  // vertical gates layout too: restoration is call-first, so the homepage
  // hero renders NO estimate form there (Santino 2026-09-11).
  vertical: "restoration",
  tradeNoun: "restoration",
  specialistPhrase: "Damage Restoration Specialists",
  announcementSuffix: "24/7 Emergency Response",
  homeAboutBlurb: "FireDEX Butler serves Cranberry Township and the surrounding PA area with professional damage restoration for homes and businesses. From the first emergency call to the final walkthrough, our team manages the entire recovery, and we answer the phone 24/7, so help is on the way the moment something goes wrong.",
} as const;

export const entityId = `${brand.canonicalUrl}/#identity`;
