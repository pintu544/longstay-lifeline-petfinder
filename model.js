(function (root) {
  "use strict";

  const FEATURE_NAMES = ["intercept", "isCat", "ageLog", "isMedium", "isLarge", "isMale", "notVaccinated", "notSterilized", "healthIncomplete", "photoScore", "hasVideo", "descScore", "feeScore", "darkness"];
  // Exact values exported by notebook/train_real.py from Kaggle starter data (14,993 rows; grouped-by-RescuerID holdout AUC 0.654).
  const COEFFICIENTS = [-0.80293318788, -0.056975133779, 1.364660673869, 0.166106958515, -0.081838092027, -0.305716502134, 0.008567207468, -0.53437302714, 0.491688846888, -1.000393708504, -0.081737265235, -0.422711952108, -0.15033002698, 0.40413224928];
  const I18N = {
    en: {
      low: "Lower wait risk", medium: "Elevated wait risk", high: "Highest wait risk",
      driverPhotos: "More listing photos", driverVideo: "Add a short video", driverDescription: "Complete the description", driverHealth: "Complete health details", driverVaccinated: "Record vaccination status", driverSterilized: "Record sterilisation status", driverFee: "Review the adoption fee",
      fixPhotos: "Add photos until the listing has at least 8.", fixVideo: "Add a short, clear video of the pet.", fixDescription: "Expand the description to about 150 words.", fixHealth: "Fill in the health fields that are currently missing.", fixVaccinated: "Update the vaccination record if it is available.", fixSterilized: "Update the sterilisation record if it is available.", fixFee: "If appropriate, consider reducing the fee to RM200 or half, whichever is lower.",
      synthetic: "Real starter-data estimate",
      outcome: "P(wait > 90 days)",
      bandMultiplier: "Risk band {band} receives a {multiplier}× demo match.",
      retention: "Estimate assumes 92% monthly retention, or {months} expected retained months within 12 months.",
      individualDrops: "Each driver is an individual estimate; drops are not additive.",
      darknessDisclosure: "Coat darkness affects this score (dark-coat holdout Brier 0.173) and is never suggested as a fix.",
      waitedDays: "days waiting"
    },
    ms: {
      low: "Risiko menunggu lebih rendah", medium: "Risiko menunggu meningkat", high: "Risiko menunggu tertinggi",
      driverPhotos: "Lebih banyak foto penyenaraian", driverVideo: "Tambah video pendek", driverDescription: "Lengkapkan penerangan", driverHealth: "Lengkapkan butiran kesihatan", driverVaccinated: "Rekod status vaksinasi", driverSterilized: "Rekod status pemandulan", driverFee: "Semak yuran pengambilan",
      fixPhotos: "Tambah foto sehingga sekurang-kurangnya 8.", fixVideo: "Tambah video pendek dan jelas tentang haiwan ini.", fixDescription: "Panjangkan penerangan kepada kira-kira 150 patah perkataan.", fixHealth: "Lengkapkan medan kesihatan yang masih kosong.", fixVaccinated: "Kemas kini rekod vaksinasi jika tersedia.", fixSterilized: "Kemas kini rekod pemandulan jika tersedia.", fixFee: "Jika sesuai, pertimbangkan untuk mengurangkan yuran kepada RM200 atau separuh, yang lebih rendah.",
      synthetic: "Anggaran data permulaan sebenar",
      outcome: "P(menunggu > 90 hari)",
      bandMultiplier: "Jalur risiko {band} menerima padanan demo {multiplier}×.",
      retention: "Anggaran mengandaikan pengekalan bulanan 92%, atau {months} bulan dijangka dikekalkan dalam tempoh 12 bulan.",
      individualDrops: "Setiap pemacu ialah anggaran individu; penurunan tidak boleh dijumlahkan.",
      darknessDisclosure: "Kegelapan bulu mempengaruhi skor ini (Brier subkumpulan bulu gelap 0.173) dan tidak pernah dicadangkan sebagai pembaikan.",
      waitedDays: "hari menunggu"
    }
  };

  function number(value, fallback, min, max) {
    let parsed;
    try { parsed = typeof value === "number" ? value : Number(value); }
    catch (_) { return fallback; }
    return Number.isFinite(parsed) ? Math.min(max, Math.max(min, parsed)) : fallback;
  }
  function choice(value, allowed, fallback) { return allowed.includes(value) ? value : fallback; }
  function normalize(input) {
    const pet = input && typeof input === "object" ? input : {};
    return {
      id: typeof pet.id === "string" ? pet.id.slice(0, 80) : "fresh-listing",
      type: choice(pet.type, ["dog", "cat"], "dog"),
      ageMonths: number(pet.ageMonths, 0, 0, 180),
      size: choice(pet.size, ["small", "medium", "large"], "small"),
      sex: choice(pet.sex, ["male", "female"], "female"),
      vaccinated: pet.vaccinated === true,
      sterilized: pet.sterilized === true,
      healthComplete: pet.healthComplete === true,
      photoCount: number(pet.photoCount, 0, 0, 100),
      hasVideo: pet.hasVideo === true,
      descriptionWords: number(pet.descriptionWords, 0, 0, 10000),
      feeRM: number(pet.feeRM, 0, 0, 100000),
      darkness: number(pet.darkness, 0, 0, 1),
      name: typeof pet.name === "string" ? pet.name.slice(0, 80) : "Fresh listing",
      waitDays: number(pet.waitDays, 0, 0, 10000)
    };
  }
  function features(pet) {
    return [1, +(pet.type === "cat"), Math.log1p(pet.ageMonths) / Math.log1p(180), +(pet.size === "medium"), +(pet.size === "large"), +(pet.sex === "male"), +(!pet.vaccinated), +(!pet.sterilized), +(!pet.healthComplete), Math.min(pet.photoCount, 10) / 10, +pet.hasVideo, Math.min(pet.descriptionWords, 200) / 200, Math.min(pet.feeRM, 500) / 500, pet.darkness];
  }
  function sigmoid(logit) { return logit >= 0 ? 1 / (1 + Math.exp(-logit)) : Math.exp(logit) / (1 + Math.exp(logit)); }
  function probabilityFor(pet) { return sigmoid(COEFFICIENTS.reduce((sum, coefficient, i) => sum + coefficient * features(pet)[i], 0)); }
  function dropFor(pet, change) { return Math.max(0, probabilityFor(pet) - probabilityFor(Object.assign({}, pet, change))) * 100; }

  function scoreListing(input) {
    let pet;
    try { pet = normalize(input); }
    catch (_) { pet = normalize(null); }
    const probability = probabilityFor(pet);
    const band = probability >= 0.5 ? "high" : probability >= 0.25 ? "medium" : "low";
    const candidates = [
      ["photos", dropFor(pet, { photoCount: Math.max(pet.photoCount, 8) }), "driverPhotos", "fixPhotos"],
      ["video", dropFor(pet, { hasVideo: true }), "driverVideo", "fixVideo"],
      ["description", dropFor(pet, { descriptionWords: Math.max(pet.descriptionWords, 150) }), "driverDescription", "fixDescription"],
      ["health", dropFor(pet, { healthComplete: true }), "driverHealth", "fixHealth"],
      ["vaccinated", dropFor(pet, { vaccinated: true }), "driverVaccinated", "fixVaccinated"],
      ["sterilized", dropFor(pet, { sterilized: true }), "driverSterilized", "fixSterilized"],
      ["fee", dropFor(pet, { feeRM: Math.min(pet.feeRM / 2, 200) }), "driverFee", "fixFee"]
    ].filter((item) => item[1] > 0.5).sort((a, b) => b[1] - a[1]).slice(0, 4);
    return {
      probability,
      riskScore: Math.max(0, Math.min(100, Math.round(probability * 100))),
      band,
      bandLabel: I18N.en[band],
      drivers: candidates.map(([key, drop, labelKey, fixKey]) => ({ key, labelKey, label: I18N.en[labelKey], suggestionKey: fixKey, suggestion: I18N.en[fixKey], expectedDrop: Number(drop.toFixed(2)) }))
    };
  }

  function rankQueue(pets) {
    return (Array.isArray(pets) ? pets : []).map((pet, index) => {
      const safePet = normalize(pet);
      return { pet: Object.assign({}, pet && typeof pet === "object" ? pet : {}, safePet), score: scoreListing(safePet), index };
    }).sort((a, b) => b.score.riskScore - a.score.riskScore || b.pet.waitDays - a.pet.waitDays || a.index - b.index).map(({ pet, score }) => Object.assign({}, pet, { score }));
  }

  function multiplierForBand(band) { return ({ low: 1, medium: 1.5, high: 2 })[band] || 1; }
  function sponsorMath(monthlyRM, band, monthlyRetention = 0.92) {
    const monthly = number(monthlyRM, 0, 0, 1000000);
    const multiplier = multiplierForBand(band);
    const retention = number(monthlyRetention, 0.92, 0, 1);
    const expectedRetainedMonths = Number((retention === 1 ? 12 : (1 - Math.pow(retention, 12)) / (1 - retention)).toFixed(2));
    const effectiveMonthlyRM = monthly * multiplier;
    return { monthlyRM: monthly, multiplier, monthlyRetention: retention, expectedRetainedMonths, effectiveMonthlyRM: Number(effectiveMonthlyRM.toFixed(2)), effectiveAnnualRM: Number((effectiveMonthlyRM * expectedRetainedMonths).toFixed(2)) };
  }
  function costModel(users) {
    const safeUsers = number(users, 1000, 0, 1000000000);
    const per1000 = { hostingRM: 2, inferenceRM: 0, totalRM: 2 };
    const conversionRate = 0.02;
    const averageMonthlyPledgeRM = 25;
    const donors = safeUsers * conversionRate;
    return { users: safeUsers, per1000, scale: safeUsers / 1000, totalEstimatedRM: Number((per1000.totalRM * safeUsers / 1000).toFixed(2)), conversionRate, averageMonthlyPledgeRM, estimatedMonthlyFundsRM: Number((donors * averageMonthlyPledgeRM).toFixed(2)), estimatedAnnualFundsRM: Number((donors * averageMonthlyPledgeRM * 12).toFixed(2)), assumptions: "Estimates only: RM2 static hosting per 1,000 users monthly; RM0 client-side inference; 2% monthly sponsor conversion; RM25 average monthly pledge." };
  }

  const samplePets = [
    { id: "pet-001", name: "Demo Pet 001", type: "dog", ageMonths: 84, size: "medium", sex: "male", vaccinated: false, sterilized: false, healthComplete: false, photoCount: 2, hasVideo: false, descriptionWords: 28, feeRM: 180, darkness: 0.82, waitDays: 147, story: "A gentle senior who enjoys quiet company." },
    { id: "pet-002", name: "Demo Pet 002", type: "cat", ageMonths: 30, size: "small", sex: "female", vaccinated: true, sterilized: false, healthComplete: true, photoCount: 3, hasVideo: false, descriptionWords: 44, feeRM: 120, darkness: 0.28, waitDays: 121, story: "Curious and calm, happiest near a sunny window." },
    { id: "pet-003", name: "Demo Pet 003", type: "dog", ageMonths: 18, size: "large", sex: "male", vaccinated: true, sterilized: true, healthComplete: true, photoCount: 5, hasVideo: false, descriptionWords: 75, feeRM: 240, darkness: 0.51, waitDays: 96, story: "A playful young dog who loves a long walk." },
    { id: "pet-004", name: "Demo Pet 004", type: "cat", ageMonths: 60, size: "small", sex: "female", vaccinated: false, sterilized: true, healthComplete: false, photoCount: 1, hasVideo: false, descriptionWords: 20, feeRM: 80, darkness: 0.9, waitDays: 172, story: "A thoughtful companion who warms up with patience." },
    { id: "pet-005", name: "Demo Pet 005", type: "dog", ageMonths: 10, size: "small", sex: "male", vaccinated: false, sterilized: false, healthComplete: true, photoCount: 2, hasVideo: true, descriptionWords: 90, feeRM: 90, darkness: 0.16, waitDays: 62, story: "Bright, bouncy, and ready to learn." },
    { id: "pet-006", name: "Demo Pet 006", type: "cat", ageMonths: 42, size: "medium", sex: "female", vaccinated: true, sterilized: true, healthComplete: false, photoCount: 4, hasVideo: true, descriptionWords: 55, feeRM: 150, darkness: 0.63, waitDays: 111, story: "An affectionate lap cat with a soft purr." }
  ];

  const api = { FEATURE_NAMES, COEFFICIENTS, I18N, normalize, features, scoreListing, rankQueue, sponsorMath, multiplierForBand, costModel, samplePets };
  if (typeof module !== "undefined" && module.exports) module.exports = api;
  root.LongstayModel = api;
})(typeof globalThis !== "undefined" ? globalThis : this);
