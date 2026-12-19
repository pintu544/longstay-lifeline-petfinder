(function () {
  "use strict";

  const model = window.LongstayModel;
  const I18N = {
    en: {
      skip: "Skip to content", brandHome: "Long-Stay Lifeline home", demoTag: "REAL-DATA MODEL · SANDBOX", title: "Give overlooked pets<br>a little more time.", introText: "Spot listing changes that may help, then direct a little monthly care toward pets predicted to wait longer.", honestyTitle: "A transparent demo", honestyText: "Model trained on Kaggle starter data (holdout AUC 0.654). Sample pets are fictional. Checkout is sandbox-only.",
      scoreEyebrow: "Try a fresh listing", scoreTitle: "What might make this pet wait?", typeLabel: "Pet type", dog: "Dog", cat: "Cat", ageLabel: "Age (months)", sizeLabel: "Size", small: "Small", mediumSize: "Medium", large: "Large", sexLabel: "Sex", female: "Female", male: "Male", photosLabel: "Photo count", wordsLabel: "Description length (words)", feeLabel: "Adoption fee (RM)", careLegend: "Care details", vaccinated: "Vaccinated", sterilized: "Sterilized", healthComplete: "Health fields complete", hasVideo: "Has a video", darknessLabel: "Coat darkness", darknessHint: "Coat darkness affects this score and is checked in subgroup metrics. It is never suggested as a fix.", scoreButton: "See this listing’s risk score", resultLabel: "P(wait > 90 days)", awaitingScore: "Your listing score will appear here", resultDisclaimer: "Estimate from Kaggle starter data (no adoption in ~100 days; holdout AUC 0.654). Not a guarantee.", driversTitle: "Small changes to consider", driversEmpty: "Score a listing to see practical, fixable suggestions.", individualDrops: "Each driver is an individual estimate; drops are not additive.", validationMessage: "Please complete each required number field with a valid value before scoring.", sponsorThisListing: "Sponsor this listing", dropPoints: "pts lower", queueEyebrow: "Meet a few demo pets", queueTitle: "A longer wait deserves a closer look.", queueIntro: "These six fictional profiles are ranked by the real-data model’s risk score (71, 60, 55, 31, 28, 19).", syntheticProfile: "FICTIONAL PROFILE", months: "months", waited: "days waiting", risk: "risk", sponsorPet: "Choose this pet", choosePetAria: "Choose {pet} for sponsorship", sponsorEyebrow: "Make room for one more", sponsorTitle: "Be a steady part of their story.", sponsorChoose: "Choose a scored listing or a demo pet to begin.", freshListing: "Fresh listing", poolCopy: "In a real program, pooled funds would be managed through verified rescuers, with records and checks to discourage misuse.", amountLegend: "Choose a monthly amount", matchLabel: "Demo matching pool", bandMultiplier: "Risk band {band} receives a {multiplier}× demo match.", annualImpactLabel: "Estimated impact within 12 months", impactNote: "Estimate only. No funds are transferred.", retention: "Estimate assumes 92% monthly retention, or {months} expected retained months within 12 months.", sandboxButton: "SANDBOX — simulate monthly support", noPayment: "No payment details are requested. This button does not charge you.", confirmation: "Sandbox confirmation", confirmationText: "You simulated RM {amount} per month for {pet}. The estimated matched impact during a 12-month window is RM {impact}. No payment was made.", costEyebrow: "An intentionally light model", costTitle: "Low overhead leaves more room for care.", costIntro: "Static hosting and on-device scoring keep the demo’s estimated running costs modest.", costCaption: "Estimated monthly amounts for 1,000 users", hostingCost: "Static hosting", inferenceCost: "Model inference (on device)", totalCost: "Estimated total", fundsRaised: "Estimated pledges raised*", footerDisclosure: "Real starter-data model · Fictional sample pets · Sandbox only · No real donations", backToTop: "Back to top ↑", languageLabel: "Language", costAssumptionDynamic: "*Estimate assumes {conversion}% monthly sponsor conversion and RM{pledge} average monthly pledge. Hosting and conversion are planning assumptions, not quotes or measured results."
    },
    ms: {
      skip: "Langkau ke kandungan", brandHome: "Laman utama Long-Stay Lifeline", demoTag: "MODEL DATA SEBENAR · SANDBOX", title: "Luangkan sedikit lagi masa<br>untuk haiwan yang terlepas pandang.", introText: "Lihat perubahan penyenaraian yang mungkin membantu, kemudian salurkan sedikit sokongan bulanan kepada haiwan yang dijangka menunggu lebih lama.", honestyTitle: "Demo yang telus", honestyText: "Model dilatih dengan data permulaan Kaggle (AUC pegangan 0.654). Haiwan contoh adalah fiksyen. Pembayaran hanya simulasi.",
      scoreEyebrow: "Cuba penyenaraian baharu", scoreTitle: "Apakah yang mungkin memanjangkan penantian haiwan ini?", typeLabel: "Jenis haiwan", dog: "Anjing", cat: "Kucing", ageLabel: "Umur (bulan)", sizeLabel: "Saiz", small: "Kecil", mediumSize: "Sederhana", large: "Besar", sexLabel: "Jantina", female: "Betina", male: "Jantan", photosLabel: "Bilangan foto", wordsLabel: "Panjang penerangan (perkataan)", feeLabel: "Yuran pengambilan (RM)", careLegend: "Butiran penjagaan", vaccinated: "Telah divaksin", sterilized: "Telah dimandulkan", healthComplete: "Medan kesihatan lengkap", hasVideo: "Mempunyai video", darknessLabel: "Kegelapan bulu", darknessHint: "Kegelapan bulu mempengaruhi skor ini dan dinilai dalam metrik subkumpulan. Ia tidak pernah dicadangkan sebagai pembaikan.", scoreButton: "Lihat skor demo penyenaraian ini", resultLabel: "P(menunggu > 90 hari)", awaitingScore: "Skor penyenaraian akan dipaparkan di sini", resultDisclaimer: "Anggaran daripada data permulaan Kaggle (AUC pegangan 0.654). Bukan jaminan.", driversTitle: "Perubahan kecil untuk dipertimbangkan", driversEmpty: "Skor penyenaraian untuk melihat cadangan praktikal yang boleh dilakukan.", individualDrops: "Setiap pemacu ialah anggaran individu; penurunan tidak boleh dijumlahkan.", validationMessage: "Lengkapkan setiap medan nombor wajib dengan nilai yang sah sebelum membuat skor.", sponsorThisListing: "Taja penyenaraian ini", dropPoints: "mata lebih rendah", queueEyebrow: "Kenali beberapa haiwan demo", queueTitle: "Penantian lebih lama wajar diberi perhatian.", queueIntro: "Enam profil fiksyen ini disusun mengikut skor risiko model data sebenar (71, 60, 55, 31, 28, 19).", syntheticProfile: "PROFIL FIKSYEN", months: "bulan", waited: "hari menunggu", risk: "risiko", sponsorPet: "Pilih haiwan ini", choosePetAria: "Pilih {pet} untuk tajaan", sponsorEyebrow: "Sediakan ruang untuk seekor lagi", sponsorTitle: "Jadi sebahagian tetap dalam kisah mereka.", sponsorChoose: "Pilih penyenaraian berskor atau haiwan demo untuk bermula.", freshListing: "Penyenaraian baharu", poolCopy: "Dalam program sebenar, dana terkumpul akan diurus oleh penyelamat yang disahkan, dengan rekod dan semakan untuk mengelakkan penyalahgunaan.", amountLegend: "Pilih jumlah bulanan", matchLabel: "Dana padanan demo", bandMultiplier: "Jalur risiko {band} menerima padanan demo {multiplier}×.", annualImpactLabel: "Anggaran impak dalam tempoh 12 bulan", impactNote: "Anggaran sahaja. Tiada dana dipindahkan.", retention: "Anggaran mengandaikan pengekalan bulanan 92%, atau {months} bulan dijangka dikekalkan dalam tempoh 12 bulan.", sandboxButton: "SANDBOX — uji sokongan bulanan", noPayment: "Butiran pembayaran tidak diminta. Butang ini tidak mengenakan bayaran.", confirmation: "Pengesahan SANDBOX", confirmationText: "Anda mensimulasikan RM {amount} sebulan untuk {pet}. Anggaran impak padanan dalam tempoh 12 bulan ialah RM {impact}. Tiada bayaran dibuat.", costEyebrow: "Model yang sengaja diringkaskan", costTitle: "Kos rendah membuka lebih ruang untuk penjagaan.", costIntro: "Pengehosan statik dan pemarkahan pada peranti mengekalkan anggaran kos operasi demo pada tahap rendah.", costCaption: "Anggaran bulanan untuk 1,000 pengguna", hostingCost: "Pengehosan statik", inferenceCost: "Inferens model (pada peranti)", totalCost: "Jumlah anggaran", fundsRaised: "Anggaran ikrar terkumpul*", footerDisclosure: "Model data permulaan sebenar · Haiwan contoh fiksyen · SANDBOX sahaja · Tiada derma sebenar", backToTop: "Kembali ke atas ↑", languageLabel: "Bahasa", costAssumptionDynamic: "*Anggaran mengandaikan penukaran penaja bulanan {conversion}% dan ikrar bulanan purata RM{pledge}. Kos pengehosan dan penukaran ialah andaian perancangan, bukan sebut harga atau hasil terukur."
    }
  };
  const stories = {
    en: { "pet-001": "A gentle senior who enjoys quiet company.", "pet-002": "Curious and calm, happiest near a sunny window.", "pet-003": "A playful young dog who loves a long walk.", "pet-004": "A thoughtful companion who warms up with patience.", "pet-005": "Bright, bouncy, and ready to learn.", "pet-006": "An affectionate lap cat with a soft purr." },
    ms: { "pet-001": "Haiwan senior yang lembut dan suka ditemani dengan tenang.", "pet-002": "Ingin tahu dan tenang, paling gembira dekat tingkap yang cerah.", "pet-003": "Anjing muda yang ceria dan suka berjalan jauh.", "pet-004": "Teman yang berhati-hati dan mesra dengan kesabaran.", "pet-005": "Cergas, ceria dan bersedia untuk belajar.", "pet-006": "Kucing pangkuan penyayang dengan dengkuran lembut." }
  };

  let language = "en";
  let freshPet = null;
  let freshScore = null;
  let sponsorPet = null;
  let sponsorScore = null;
  let confirmationData = null;
  let hasValidationError = false;
  const byId = (id) => document.getElementById(id);
  const currency = (value) => `RM ${Number(value).toFixed(2).replace(/\.00$/, "")}`;
  const petDisplayName = () => !sponsorPet ? t("sponsorChoose") : sponsorPet.id === "fresh-listing" ? t("freshListing") : sponsorPet.name;
  const format = (key, values) => Object.entries(values).reduce((result, [name, value]) => result.replaceAll(`{${name}}`, value), t(key));

  function t(key) { return I18N[language][key] || key; }
  function translatePage() {
    document.documentElement.lang = language;
    document.title = language === "en" ? "Long-Stay Lifeline — Give the overlooked a little more time" : "Long-Stay Lifeline — Beri perhatian dan sedikit lagi masa";
    document.querySelectorAll("[data-i18n]").forEach((element) => {
      const value = t(element.dataset.i18n);
      if (element.dataset.i18n === "title") element.innerHTML = value;
      else element.textContent = value;
    });
    document.querySelectorAll("[data-language]").forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.language === language)));
    document.querySelector(".language-toggle").setAttribute("aria-label", t("languageLabel"));
    document.querySelector(".brand").setAttribute("aria-label", t("brandHome"));
    byId("validation-message").textContent = hasValidationError ? t("validationMessage") : "";
    const disclosure = document.querySelector(".honesty-note");
    disclosure.setAttribute("aria-label", `${t("honestyTitle")}. ${t("honestyText")}`);
    renderScore(freshScore);
    renderQueue();
    renderSponsor();
    renderCosts();
    renderConfirmation();
  }

  function readListing(form) {
    const data = new FormData(form);
    return {
      id: "fresh-listing", name: language === "en" ? "Fresh listing" : "Penyenaraian baharu",
      type: data.get("type"), ageMonths: Number(data.get("ageMonths")), size: data.get("size"), sex: data.get("sex"),
      vaccinated: data.has("vaccinated"), sterilized: data.has("sterilized"), healthComplete: data.has("healthComplete"),
      photoCount: Number(data.get("photoCount")), hasVideo: data.has("hasVideo"), descriptionWords: Number(data.get("descriptionWords")),
      feeRM: Number(data.get("feeRM")), darkness: Number(data.get("darkness")) / 100, waitDays: 0
    };
  }

  function renderScore(score) {
    if (!score) {
      byId("risk-number").textContent = "—";
      byId("result-heading").textContent = t("awaitingScore");
      byId("risk-meter-fill").style.width = "0%";
      byId("drivers-list").replaceChildren();
      byId("drivers-empty").hidden = false;
      byId("result-sponsor").hidden = true;
      byId("individual-drops-note").textContent = t("individualDrops");
      return;
    }
    const band = model.I18N[language][score.band];
    byId("risk-number").textContent = score.riskScore;
    byId("result-heading").textContent = band;
    byId("risk-meter-fill").style.width = `${score.riskScore}%`;
    const list = byId("drivers-list");
    list.replaceChildren();
    byId("drivers-empty").hidden = score.drivers.length > 0;
    for (const driver of score.drivers) {
      const item = document.createElement("li");
      item.className = "driver";
      const label = document.createElement("span"); label.className = "driver-title"; label.textContent = model.I18N[language][driver.labelKey];
      const suggestion = document.createElement("span"); suggestion.className = "driver-suggestion"; suggestion.textContent = model.I18N[language][driver.suggestionKey];
      const drop = document.createElement("span"); drop.className = "driver-drop"; drop.textContent = `−${driver.expectedDrop} ${t("dropPoints")}`;
      item.append(label, suggestion, drop); list.append(item);
    }
    byId("result-sponsor").hidden = false;
    byId("individual-drops-note").textContent = t("individualDrops");
  }

  function renderQueue() {
    const queue = model.rankQueue(model.samplePets);
    const list = byId("pet-queue");
    list.replaceChildren();
    queue.forEach((pet) => {
      const item = document.createElement("li"); item.className = "pet-card";
      const token = document.createElement("div"); token.className = "pet-token";
      const initials = document.createElement("strong"); initials.textContent = pet.name.slice(0, 1);
      const synthetic = document.createElement("span"); synthetic.textContent = t("syntheticProfile"); token.append(initials, synthetic);
      const main = document.createElement("div"); main.className = "pet-card-main";
      const name = document.createElement("h3"); name.textContent = pet.name;
      const meta = document.createElement("p"); meta.className = "pet-meta"; meta.textContent = `${pet.type === "dog" ? t("dog") : t("cat")} · ${pet.ageMonths} ${t("months")} · ${pet.waitDays} ${t("waited")}`;
      const story = document.createElement("p"); story.className = "pet-story"; story.textContent = stories[language][pet.id];
      main.append(name, meta, story);
      const foot = document.createElement("div"); foot.className = "pet-card-foot";
      const risk = document.createElement("span"); risk.className = "pet-risk"; risk.textContent = `${t("risk")}: `;
      const number = document.createElement("b"); number.textContent = pet.score.riskScore; risk.append(number, " / 100");
      const button = document.createElement("button"); button.className = "pet-select"; button.type = "button"; button.dataset.petId = pet.id; button.textContent = t("sponsorPet"); button.setAttribute("aria-label", format("choosePetAria", { pet: pet.name }));
      foot.append(risk, button); item.append(token, main, foot); list.append(item);
    });
  }

  function renderSponsor() {
    const amount = Number(new FormData(byId("sponsor-form")).get("monthlyRM") || 25);
    const band = sponsorScore ? sponsorScore.band : "low";
    const impact = model.sponsorMath(amount, band);
    const bandLabel = model.I18N[language][band];
    byId("match-multiplier").textContent = `${impact.multiplier}×`;
    byId("annual-impact").textContent = currency(impact.effectiveAnnualRM);
    byId("match-explanation").textContent = format("bandMultiplier", { band: bandLabel, multiplier: impact.multiplier });
    byId("retention-note").textContent = format("retention", { months: impact.expectedRetainedMonths });
    byId("sponsor-pet-name").textContent = petDisplayName();
    byId("sponsor-form").querySelector("button[type=submit]").disabled = !sponsorPet;
    renderConfirmation();
  }

  function renderCosts() {
    const costs = model.costModel(1000);
    byId("cost-hosting").textContent = currency(costs.per1000.hostingRM);
    byId("cost-inference").textContent = currency(costs.per1000.inferenceRM);
    byId("cost-total").textContent = currency(costs.per1000.totalRM);
    byId("cost-raised").textContent = currency(costs.estimatedMonthlyFundsRM);
    byId("cost-assumptions").textContent = format("costAssumptionDynamic", {
      conversion: costs.conversionRate * 100,
      pledge: costs.averageMonthlyPledgeRM
    });
  }

  function selectSponsorPet(pet, score) {
    sponsorPet = pet;
    sponsorScore = score;
    confirmationData = null;
    renderSponsor();
    const section = byId("sponsor-section");
    section.querySelector("h2").focus({ preventScroll: true });
    section.scrollIntoView({ behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth", block: "start" });
  }

  function renderConfirmation() {
    const confirmation = byId("confirmation");
    confirmation.hidden = !confirmationData;
    if (confirmationData) confirmation.textContent = format("confirmationText", { ...confirmationData, pet: petDisplayName() });
  }

  document.querySelectorAll("[data-language]").forEach((button) => button.addEventListener("click", () => {
    language = button.dataset.language;
    translatePage();
  }));

  byId("darkness").addEventListener("input", (event) => { byId("darkness-value").value = `${event.currentTarget.value}%`; });
  byId("score-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const form = event.currentTarget;
    const numericFields = [...form.querySelectorAll("input[type=number][required]")];
    const invalid = numericFields.find((field) => !field.value || !field.validity.valid);
    if (invalid) {
      hasValidationError = true;
      byId("validation-message").textContent = t("validationMessage");
      invalid.focus();
      return;
    }
    hasValidationError = false;
    byId("validation-message").textContent = "";
    freshPet = readListing(form);
    freshScore = model.scoreListing(freshPet);
    renderScore(freshScore);
    renderSponsor();
  });
  byId("score-form").addEventListener("invalid", () => {
    hasValidationError = true;
    byId("validation-message").textContent = t("validationMessage");
  }, true);
  byId("result-sponsor").addEventListener("click", () => {
    if (freshPet && freshScore) selectSponsorPet(freshPet, freshScore);
  });
  byId("pet-queue").addEventListener("click", (event) => {
    const button = event.target.closest("[data-pet-id]");
    if (!button) return;
    const pet = model.samplePets.find((item) => item.id === button.dataset.petId);
    if (pet) selectSponsorPet(pet, model.scoreListing(pet));
  });
  byId("sponsor-form").addEventListener("change", renderSponsor);
  byId("sponsor-form").addEventListener("submit", (event) => {
    event.preventDefault();
    if (!sponsorPet || !sponsorScore) return;
    const amount = Number(new FormData(event.currentTarget).get("monthlyRM") || 25);
    const impact = model.sponsorMath(amount, sponsorScore.band);
    confirmationData = { amount, impact: impact.effectiveAnnualRM.toFixed(2) };
    renderConfirmation();
  });

  translatePage();
})();
