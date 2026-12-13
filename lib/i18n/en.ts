import type { CommercialDocument, Ministry } from "../camdx/types.ts";
import type { HopStatus, PartyRole } from "../provenance.ts";
import type { ReportError, ReportReason } from "../report.ts";
import type { FindingCode, Verdict } from "../trust/verdict.ts";

type Params = Record<string, string>;

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
/** 2026-09-02 becomes 2 Sep 2026. */
const date = (iso: string) => {
  const [year, month, day] = iso.split("-").map(Number);
  return `${day} ${MONTHS[month - 1]} ${year}`;
};

/*
 * ═══ ALL APP TEXT · ENGLISH ═══
 * One block per screen, in the order of the user-flow canvas. Change the wording here, and the Khmer in km.ts.
 * TypeScript fails the build if a text exists in one language only.
 */
export const en = {
  date,

  // ─── Shared: header, bottom nav, scan button, verdicts, ministries ───
  nav: { home: "Home", shop: "Shops", report: "Report", privacy: "Privacy" },
  switchLang: "ខ្មែរ",
  back: "Back",
  scanCta: "Scan a product",
  verdict: {
    verified: "Verified by the ministries",
    caution: "Check before you buy",
    avoid: "Do not buy",
  } satisfies Record<Verdict, string>,
  ministry: {
    MISTI: "Ministry of Industry",
    MOC: "Ministry of Commerce",
    MEF: "Ministry of Economy and Finance",
  } satisfies Record<Ministry, string>,
  simulated: "SIMULATED",
  captured: "SANDBOX CAPTURE",
  live: "LIVE SANDBOX",

  // ─── Home ───
  home: {
    kicker: "Buy with confidence",
    title: ["Know what you buy.", "Trust what you use."],
    intro: "Scan a product to see if it's real, safe, and where it came from.",
    tagline: "Is it real? Is it safe? Where is it from?",
    sourceBefore: "Answers come from government records:",
    sourceAfter: "shared through CamDX",
    howTitle: "How it works",
    how: [
      { title: "1. Scan the pack", text: "Point your camera at the QR code. No QR? Upload a photo or type the code instead." },
      { title: "2. We ask the ministries", text: "We check the product, its batch and its maker with three ministries." },
      { title: "3. You get one clear answer", text: "With the reasons behind it." },
    ],
    shortVerdict: { verified: "Verified", caution: "Check before you buy", avoid: "Do not buy" } satisfies Record<Verdict, string>,
    faqTitle: "Questions",
    faq: [
      { q: "Is it free?", a: "Yes. Checking a product is free for shoppers." },
      {
        q: "Where do the answers come from?",
        a: "From records held by the Ministry of Industry (MISTI), the Ministry of Commerce (MOC) and the Ministry of Economy and Finance (MEF). Every reason shows its source.",
      },
      { q: "What if my product isn't found?", a: "We tell you not to buy it, because it may be fake. You can report it to inspectors in a few taps." },
      {
        q: "Do you collect my personal data?",
        a: "No. A check needs no personal data. If you report a product, your phone number is optional and goes only to MISTI, for 90 days.",
      },
    ],
    demoBefore: "This demo uses",
    demoAfter: "records.",
  },

  // ─── Scan: camera, upload, type a code ───
  scan: {
    title: "Scan a product",
    tabCamera: "Scan QR",
    tabUpload: "Upload photo",
    tabType: "Type code",
    point: "Point your camera at the QR code on the pack",
    private: "The code is read on your phone. No photo is sent.",
    reading: "Reading photo…",
    photoError: "Couldn't open this photo. Try a JPG or PNG, or use the camera.",
    cameraError: "Camera not available. Allow camera access, or upload a photo.",
    close: "Close",
    typeTitle: "Type the product code",
    typeIntro: "Use the code printed on the pack.",
    product: "Product code",
    batch: "Batch number",
    batchHint: "(optional, gives a fuller check)",
    submit: "Check this product",
    uploadNote: "works the same way: pick a photo of the QR code and it is read on your phone.",
  },

  // ─── Can't read the code (/invalid-qr) ───
  invalidQr: {
    title: "We can't read this code",
    reason: "The QR code is blurry, or it isn't a product code (for example, a payment QR).",
    scanAgain: "Scan again",
    typeCode: "Type the code instead",
    report: "Report a product",
    /** Reads as one sentence around the "Do not buy" verdict label. */
    unlistedBefore: "If the code is clear but no ministry has it on record, you'll see",
    unlistedAfter: "instead.",
  },

  // ─── Checking (while the ministries answer) ───
  checking: {
    title: "Checking with 3 ministries…",
    status: "Checking",
    what: {
      MISTI: "Product, batch, licence, recalls",
      MOC: "Is the maker a real company?",
      MEF: "Tax and trade papers",
    } satisfies Record<Ministry, string>,
  },

  // ─── Answer (/check) ───
  answer: {
    source: "Source",
    record: "record",
    noBatch: "no batch yet",
    trail: "Where it came from",
    asked: "What we asked",
    report: "Report this product",
    batch: "Batch number (on the pack)",
    check: "Check",
    errorTitle: "The ministries' system didn't answer",
    errorText: "This is a connection problem, not a result for your product. Please try again.",
  },
  findings: {
    "product.on_record": () => "Registered with the Ministry of Industry.",
    "product.no_record": () => "Not registered with the Ministry of Industry.",
    "product.revoked": () => "The Ministry of Industry has cancelled this product's registration.",
    "product.unknown": () => "The Ministry of Industry has no clear registration status.",
    "product.not_found": () => "The Ministry of Industry has no product with this code. It may be fake.",
    "batch.on_record": () => "Your batch is on record.",
    "batch.recalled": () => "This batch is recalled.",
    "batch.expired": (p: Params) => `This batch expired on ${date(p.date)}.`,
    "batch.unknown": () => "This batch has no clear status.",
    "batch.not_found": (p: Params) => `Batch ${p.ref} is not on record for this product.`,
    "batch.not_given": () => "Add the batch number from the pack for a fuller check.",
    "notice.recall": () => "There is an open recall.",
    "notice.safety_alert": () => "There is an open safety warning.",
    "notice.suspect_report": () => "Inspectors are looking into a report about this product.",
    "notice.batch_scoped": (p: Params) =>
      `Some batches of this product ${p.type === "RECALL" ? "are recalled" : "have a safety warning"}. Add your batch number to check yours.`,
    "license.active": (p: Params) => `Product licence valid until ${date(p.until)}.`,
    "license.expired": () => "Its product licence has expired.",
    "license.suspended": () => "Its product licence is suspended.",
    "license.revoked": () => "Its product licence has been cancelled.",
    "license.none": () => "No product licence on record.",
    "company.active": (p: Params) => `${p.role === "maker" ? "Made" : "Imported"} by ${p.name}, an active registered company.`,
    "company.inactive": (p: Params) => `The ${p.role}, ${p.name}, is no longer an active company.`,
    "company.unknown": (p: Params) => `The ${p.role}, ${p.name}, has no clear company status.`,
    "company.not_found": (p: Params) => `The ${p.role} is not in the company register.`,
    "tax.active": () => "The maker is registered for tax.",
    "tax.inactive": () => "The maker's tax registration is not active.",
    "tax.none": () => "The maker has no tax registration on record.",
  } satisfies Record<FindingCode, (p: Params) => string>,

  // ─── Where it came from ───
  trail: {
    title: "Where it came from",
    party: { maker: "Made by", importer: "Imported by", dealer: "Passed on by", seller: "Sold by" } satisfies Record<PartyRole, string>,
    soldTo: {
      maker: "Sold", importer: "Sold to the importer", dealer: "Sold on", seller: "Sold to the shop",
    } satisfies Record<PartyRole, string>,
    event: { DELIVERY_NOTE: "Delivered", PURCHASE_ORDER: "Ordered", RECEIPT: "Paid for" },
    document: {
      INVOICE: "Invoice", DELIVERY_NOTE: "Delivery note", PURCHASE_ORDER: "Purchase order", RECEIPT: "Receipt",
    } satisfies Record<CommercialDocument["document_type"], string>,
    status: {
      verified: "Checked by MEF",
      unverified: "Not checked yet",
      rejected: "Rejected: ask the seller",
    } satisfies Record<HopStatus, string>,
    empty: "No trade papers on record name this product. Ask the seller where it came from.",
    noteBefore: "If a trade paper is missing or rejected, we show it here and tell you to",
    noteStrong: "ask the seller.",
    noPrices: "Prices and contact details are never shown.",
  },

  // ─── What we asked, and why ───
  asked: {
    title: "What we asked, and why",
    intro: "Every request this check made.",
    noPersonalData: "No personal data was asked for.",
    why: "Why we asked:",
    kept: "What we kept:",
    ministry: {
      MISTI: {
        why: "to find the product and check its batch, licence and recalls.",
        kept: "product name and code, batch dates, licence, status.",
      },
      MOC: { why: "to confirm the maker is a real, active company.", kept: "company name, registration number, status." },
      MEF: {
        why: "to confirm the maker is registered for tax and to trace the trade papers.",
        kept: "tax status; who sold to whom, and when.",
      },
    } satisfies Record<Ministry, { why: string; kept: string }>,
    dropped: "Everything else is dropped before you see the result.",
    log: "Data exchange log",
    purpose: "Purpose",
    fields: "Fields kept",
    records: "records",
  },

  // ─── Report a product ───
  report: {
    title: "Report a product",
    intro: "Your report goes to Ministry of Industry inspectors. You can stay anonymous.",
    product: "Product",
    shop: "Where did you buy it?",
    shopHint: "Shop name and area",
    reason: "What's wrong?",
    reasons: {
      COUNTERFEIT: "Looks fake",
      HARMFUL_REACTION: "Made me unwell",
      EXPIRED_ON_SALE: "Expired",
      MISLABELLED: "Wrong label",
      OTHER: "Other",
    } satisfies Record<ReportReason, string>,
    phone: "Phone number (optional)",
    phoneHint: "Leave empty to stay anonymous",
    consent: "Inspectors may call me about this report",
    consentNote: "Only MISTI sees your number, for 90 days.",
    send: "Send report",
    sending: "Sending…",
    errors: {
      product: "Enter the product code from the pack.",
      shop: "Say where you bought it, so inspectors can find it.",
      reason: "Choose what is wrong with the product.",
      phone: "Enter a Cambodian phone number, or leave it empty to stay anonymous.",
      consent: "Tick the box to share your phone number, or leave it empty to stay anonymous.",
    } satisfies Record<ReportError, string>,
    sentTitle: "Thank you. Your report is ready.",
    sentNote: "Demo only: the test system can't receive reports yet, so nothing was sent.",
    sentProblem: "Problem",
    sentTo: "Goes to",
    sentToValue: "Ministry of Industry inspectors",
    sentPhone: "Your phone",
    phoneShared: "MISTI only, for 90 days",
    phoneNotShared: "Not shared",
    payload: "What MISTI would receive",
  },

  // ─── Recall Radar for shops ───
  shop: {
    title: "Recall Radar for shops",
    intro: (max: number) => `Check your stock against recalls. Paste up to ${max} products.`,
    stock: "Your stock",
    submit: "Check my shelf",
    sample: "Try a sample",
    remove: (n: number) => (n === 0 ? "Nothing to take off the shelf" : `${n} ${n === 1 ? "product" : "products"} to take off the shelf`),
    advice: { avoid: "Do not sell.", caution: "Check.", verified: "OK" } satisfies Record<Verdict, string>,
    stockNote: "stock records",
  },

  // ─── Your privacy ───
  privacy: {
    title: "Your privacy",
    intro: "What we read, and why.",
    promises: [
      "Checking a product needs no personal data.",
      "We only ask for what the check needs, and say why each time.",
      "Owner names, phone numbers, emails and prices are dropped before you see a result.",
      "Every result shows exactly what we asked.",
    ],
    sourcesTitle: "Where the answers come from",
    sources: {
      MISTI: "Products, batches, licences, recalls",
      MOC: "Registered companies",
      MEF: "Tax status and trade papers",
    } satisfies Record<Ministry, string>,
    reportTitle: "If you report a product",
    reportText: "Your phone number is optional. If you share it, only MISTI sees it, for 90 days.",
    fieldsTitle: "Every field we keep",
  },
};

export type Messages = typeof en;
