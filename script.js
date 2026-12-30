const CONFIG_SHEET_URL = "";
const TRAVEL_RATE_PER_KM = 0.5;
const CONFIG_CACHE_KEY = "ban-photo-published-config-v2";
const LEGACY_CONFIG_CACHE_KEY = "ban-photo-published-config-v1";
const DEFAULT_GALLERY = [
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/fc9049cde710421a9596d930da7dea41_evenement-course.jpg", alt: "Coureurs lors d’une course en plein air, sous les arbres d’automne", caption: "Événementiel" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/472e95839072447289941621083bb2a6_evenement-sprint.jpg", alt: "Deux coureurs sprintent côte à côte sur la piste", caption: "Événementiel" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/1747ed3291ae4285b900aee823fd7d6b_portrait-nb.jpg", alt: "Portrait en noir et blanc, regard expressif sous un bandana", caption: "Portrait" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/3ba489c58f754054b0b30492bb8dce84_bmx-01.jpg", alt: "Un cycliste en BMX, photographié en filé dans la rue", caption: "Sport / Street" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/fb35b24c7cfd44d58bd4b6a217652434_bmx-02.jpg", alt: "Un cycliste traverse le skatepark en BMX, arrière-plan en mouvement", caption: "Sport / Street" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/e91a3fcf119b48a6ba4fe907ca72607e_rugby-passe.jpg", alt: "Un joueur de rugby passe le ballon en pleine action", caption: "Sport / Rugby" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/2047907c3afe4f5a836aa35e5a58f5ff_rugby-dos.jpg", alt: "Un joueur de rugby vu de dos, maillot orange au cœur du match", caption: "Sport / Rugby" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/81629f726fce46b5a025172a49ea30ba_rugby-ballon.jpg", alt: "Un joueur ramasse le ballon sur le terrain de rugby", caption: "Sport / Rugby" },
  { url: "https://customer-assets-rejwkqb3.emergentagent.net/wingman/6aca397c-4b6a-4f4b-a123-92e1f97ea5bd/attachments/a96ba08e424d4b74b9373c756132f9a4_portrait-lunettes-nb.jpg", alt: "Portrait spontané en noir et blanc d’une personne portant des lunettes", caption: "Portrait" },
  { url: "https://customer-assets-7cd3h4nn.emergentagent.net/wingman/00892f41-2a78-4ed1-b07a-3f78dc522640/attachments/c87de2071b4e4216b33347f270aed0ce_1000005594.jpg", alt: "Un jeune homme grimpé dans un arbre, une balançoire en corde devant les montagnes", caption: "Sport / Street" },
  { url: "https://customer-assets-7cd3h4nn.emergentagent.net/wingman/00892f41-2a78-4ed1-b07a-3f78dc522640/attachments/e57124c25cd64fc38b41cc37c369b410_1000005450.jpg", alt: "Un cycliste en VTT en filé devant le public d’une course", caption: "Événementiel" },
  { url: "https://customer-assets-7cd3h4nn.emergentagent.net/wingman/00892f41-2a78-4ed1-b07a-3f78dc522640/attachments/c18c3f4da3f24ebdb4d554282cdd3776_1000001772.webp", alt: "Portrait d’une jeune femme qui applique du gloss, lunettes sur la tête", caption: "Portrait" },
  { url: "https://customer-assets-7cd3h4nn.emergentagent.net/wingman/00892f41-2a78-4ed1-b07a-3f78dc522640/attachments/773bd8ae331d4333a6f3988ba52c5600_1000001774.webp", alt: "Musiciens en tenues colorées et pailletées pendant un concert", caption: "Événementiel" },
  { url: "https://customer-assets-7cd3h4nn.emergentagent.net/wingman/00892f41-2a78-4ed1-b07a-3f78dc522640/attachments/55b7cb291fa54842ad8b612d9e17f37b_1000004609.jpg", alt: "Pancarte en carton « Des dents cassées pour des voix entendues »", caption: "Blocus" }
];

const DEFAULT_CONFIG = {
  formEndpoint: "",
  contactEmail: "e.gonzalesaubert@gmail.com",
  instagramUrl: "https://instagram.com/ban.photo_",
  prices: [
    {
      duration: "1 h",
      durationValue: "1",
      description: "Un moment rien qu’à vous",
      offers: [
        { audience: "Solo", audienceKey: "solo", basePrice: 35, includedPhotos: 3 },
        { audience: "Couple / 2 personnes", audienceKey: "couple", basePrice: 55, includedPhotos: 5 },
        { audience: "Famille / groupe (3–5)", audienceKey: "groupe", basePrice: 75, includedPhotos: 6 }
      ]
    },
    {
      duration: "1 h 30",
      durationValue: "1.5",
      description: "Une durée à imaginer ensemble",
      offers: [
        { audience: "Toutes les formules", audienceKey: "toutes", basePrice: null }
      ]
    },
    {
      duration: "2 h",
      durationValue: "2",
      description: "Le temps de prendre son temps",
      offers: [
        { audience: "Solo", audienceKey: "solo", basePrice: 60, includedPhotos: 6 }
      ]
    }
  ],
  extraPhotoPrice: 5,
  eventOffer: {
    title: "Événementiel",
    description: "Soirées, anniversaires, associations, mariages, événements d’entreprise et événements sportifs.",
    priceLabel: "À partir de 40 €/h",
    hourlyBasePrice: 40,
    minimumDurationHours: 2,
    minimumDuration: "2 h minimum",
    deliveryTime: "Photos retouchées livrées sous une semaine",
    quoteNote: "Devis personnalisé selon l’événement",
    travelNote: `Déplacement : ${formatTravelRate(TRAVEL_RATE_PER_KM)} €/km parcouru`
  },
  travelRatePerKm: TRAVEL_RATE_PER_KM,
  announcement: "",
  availabilityText: "Étudiant, je photographie le week-end et pendant les vacances scolaires.",
  holidayPeriods: [
    { start: "2026-10-17", end: "2026-11-02" },
    { start: "2026-12-19", end: "2027-01-04" },
    { start: "2027-02-20", end: "2027-03-08" },
    { start: "2027-04-17", end: "2027-05-03" },
    { start: "2027-07-03", end: "2027-09-01" }
  ],
  headline: "Photographe à Vaison-la-Romaine",
  subtitle: "Venez à moi à Vaison-la-Romaine, ou je me déplace chez vous et sur le lieu de votre choix.",
  gallery: DEFAULT_GALLERY
};

const CONFIG_KEYS = new Set([
  "solo_1h", "couple_1h", "groupe_1h", "solo_2h", "evenementiel_heure",
  "photo_supplementaire", "deplacement", "contact_email", "instagram_url",
  "bandeau_annonce", "disponibilites_texte", "vacances", "titre_accroche",
  "sous_titre", "galerie"
]);
const PRICE_KEYS = {
  solo_1h: ["1", "solo"],
  couple_1h: ["1", "couple"],
  groupe_1h: ["1", "groupe"],
  solo_2h: ["2", "solo"]
};

const formulaGrid = document.querySelector("#formula-grid");
const bookingForm = document.querySelector("#booking-form");
const dateFeedback = document.querySelector("#date-feedback");
const formStatus = document.querySelector("#form-status");
const typeSelect = bookingForm.querySelector('[name="type_shooting"]');
const eventDetails = bookingForm.querySelector("#event-details-field");
const eventDetailsInput = bookingForm.querySelector('[name="details_evenement"]');
const durationSelect = bookingForm.querySelector('[name="duree"]');
const peopleInput = bookingForm.querySelector('[name="nombre_personnes"]');
const locationSelect = bookingForm.querySelector('[name="mode_lieu"]');
const addressField = bookingForm.querySelector("#address-field");
const addressInput = bookingForm.querySelector('[name="lieu"]');
const priceEstimate = bookingForm.querySelector("#price-estimate");
const galleryGrid = document.querySelector("#gallery-grid");
const config = cloneConfig(DEFAULT_CONFIG);

function cloneConfig(value) {
  return JSON.parse(JSON.stringify(value));
}

function parseCsvRows(csv) {
  const rows = [];
  let row = [];
  let field = "";
  let inQuotes = false;
  let closedQuote = false;
  const text = csv.replace(/^\uFEFF/, "");
  for (let index = 0; index < text.length; index += 1) {
    const character = text[index];
    if (inQuotes) {
      if (character === '"' && text[index + 1] === '"') {
        field += '"';
        index += 1;
      } else if (character === '"') {
        inQuotes = false;
        closedQuote = true;
      } else {
        field += character;
      }
    } else if (closedQuote && character === ",") {
      row.push(field);
      field = "";
      closedQuote = false;
    } else if (closedQuote && (character === "\n" || character === "\r")) {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
      closedQuote = false;
    } else if (closedQuote) {
      throw new Error("CSV mal formé");
    } else if (character === '"' && field === "") {
      inQuotes = true;
    } else if (character === '"') {
      throw new Error("CSV mal formé");
    } else if (character === ",") {
      row.push(field);
      field = "";
    } else if (character === "\n" || character === "\r") {
      if (character === "\r" && text[index + 1] === "\n") index += 1;
      row.push(field);
      if (row.some((cell) => cell.trim() !== "")) rows.push(row);
      row = [];
      field = "";
    } else {
      field += character;
    }
  }
  if (inQuotes) throw new Error("CSV incomplet");
  row.push(field);
  if (row.some((cell) => cell.trim() !== "")) rows.push(row);
  return rows;
}

function parseMoney(value, allowZero = false) {
  const normalized = value.trim().replace(/\s|€/g, "").replace(",", ".");
  if (!/^\d+(?:\.\d{1,2})?$/.test(normalized)) throw new Error("Montant incorrect");
  const amount = Number(normalized);
  if (!Number.isFinite(amount) || amount > 100000 || (!allowZero && amount <= 0)) throw new Error("Montant hors limites");
  return amount;
}

function isHttpUrl(value) {
  if (!value) return true;
  try {
    const url = new URL(value);
    return url.protocol === "https:" || url.protocol === "http:";
  } catch {
    return false;
  }
}

function parseDateRanges(value) {
  if (!value.trim()) return [];
  return value.split("|").map((range) => {
    const match = range.trim().match(/^(\d{4}-\d{2}-\d{2})\s*\/\s*(\d{4}-\d{2}-\d{2})$/);
    if (!match || match[1] > match[2]) throw new Error("Période de vacances incorrecte");
    const start = new Date(`${match[1]}T12:00:00`);
    const end = new Date(`${match[2]}T12:00:00`);
    if (Number.isNaN(start.valueOf()) || Number.isNaN(end.valueOf()) || start.toISOString().slice(0, 10) !== match[1] || end.toISOString().slice(0, 10) !== match[2]) {
      throw new Error("Date de vacances incorrecte");
    }
    return { start: match[1], end: match[2] };
  });
}

function parseGallery(value) {
  if (!value.trim()) return cloneConfig(DEFAULT_GALLERY);
  return value.split("|").map((entry) => {
    const [rawUrl, ...captionParts] = entry.split(";");
    const url = rawUrl.trim();
    const caption = captionParts.join(";").trim();
    if (!url || !isHttpUrl(url) || new URL(url).protocol === "file:") throw new Error("Adresse de galerie incorrecte");
    if (caption.length > 160) throw new Error("Légende trop longue");
    return { url, alt: caption || "Photo de la galerie Ban Photo", caption };
  });
}

function parseOverrides(csv) {
  const rows = parseCsvRows(csv);
  if (rows.length < 1 || rows[0].length !== 2 || rows[0][0].trim().toLowerCase() !== "key" || rows[0][1].trim().toLowerCase() !== "value") {
    throw new Error("En-tête CSV incorrect");
  }
  const overrides = {};
  for (const row of rows.slice(1)) {
    if (row.length !== 2) throw new Error("Ligne CSV incorrecte");
    const key = row[0].trim();
    const value = row[1].trim();
    if (!CONFIG_KEYS.has(key) || Object.hasOwn(overrides, key)) throw new Error("Clé de configuration incorrecte");
    if (["solo_1h", "couple_1h", "groupe_1h", "solo_2h", "evenementiel_heure"].includes(key)) {
      overrides[key] = parseMoney(value);
    } else if (key === "photo_supplementaire") {
      overrides[key] = parseMoney(value);
    } else if (key === "deplacement") {
      overrides[key] = parseMoney(value, true);
    } else if (key === "contact_email") {
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) throw new Error("Adresse e-mail incorrecte");
      overrides[key] = value;
    } else if (key === "instagram_url") {
      if (!isHttpUrl(value)) throw new Error("Lien Instagram incorrect");
      overrides[key] = value;
    } else if (key === "vacances") {
      overrides[key] = parseDateRanges(value);
    } else if (key === "galerie") {
      overrides[key] = parseGallery(value);
    } else {
      if (value.length > 500) throw new Error("Texte de configuration trop long");
      overrides[key] = value;
    }
  }
  if (Object.keys(overrides).length === 0) throw new Error("Aucune configuration à charger");
  return overrides;
}

function resetConfig() {
  Object.assign(config, cloneConfig(DEFAULT_CONFIG));
}

function applyOverrides(overrides) {
  for (const [key, [durationValue, audienceKey]] of Object.entries(PRICE_KEYS)) {
    if (!Object.hasOwn(overrides, key)) continue;
    const formula = config.prices.find((item) => item.durationValue === durationValue);
    const offer = formula.offers.find((item) => item.audienceKey === audienceKey);
    offer.basePrice = overrides[key];
  }
  if (Object.hasOwn(overrides, "evenementiel_heure")) {
    config.eventOffer.hourlyBasePrice = overrides.evenementiel_heure;
    config.eventOffer.priceLabel = `À partir de ${formatEuro(overrides.evenementiel_heure)}/h`;
  }
  if (Object.hasOwn(overrides, "photo_supplementaire")) config.extraPhotoPrice = overrides.photo_supplementaire;
  if (Object.hasOwn(overrides, "deplacement")) {
    config.travelRatePerKm = overrides.deplacement;
    config.eventOffer.travelNote = overrides.deplacement ? `Déplacement : ${formatTravelRate(overrides.deplacement)} €/km parcouru` : "Déplacement inclus";
  }
  if (Object.hasOwn(overrides, "contact_email")) config.contactEmail = overrides.contact_email;
  if (Object.hasOwn(overrides, "instagram_url")) config.instagramUrl = overrides.instagram_url;
  if (Object.hasOwn(overrides, "bandeau_annonce")) config.announcement = overrides.bandeau_annonce;
  if (Object.hasOwn(overrides, "disponibilites_texte")) config.availabilityText = overrides.disponibilites_texte;
  if (Object.hasOwn(overrides, "vacances")) config.holidayPeriods = overrides.vacances;
  if (Object.hasOwn(overrides, "titre_accroche")) config.headline = overrides.titre_accroche;
  if (Object.hasOwn(overrides, "sous_titre")) config.subtitle = overrides.sous_titre;
  if (Object.hasOwn(overrides, "galerie")) config.gallery = overrides.galerie;
}

function formatEuro(value) {
  return new Intl.NumberFormat("fr-FR", { maximumFractionDigits: 2 }).format(value);
}

function formatTravelRate(value) {
  return new Intl.NumberFormat("fr-FR", { minimumFractionDigits: 2, maximumFractionDigits: 2 }).format(value);
}

function readCachedOverrides() {
  try {
    const csv = window.localStorage.getItem(CONFIG_CACHE_KEY);
    if (csv) return parseOverrides(csv);
    const legacyCsv = window.localStorage.getItem(LEGACY_CONFIG_CACHE_KEY);
    if (!legacyCsv) return null;
    const legacyOverrides = parseOverrides(legacyCsv);
    delete legacyOverrides.deplacement;
    return legacyOverrides;
  } catch {
    return null;
  }
}

function renderPrices() {
  formulaGrid.replaceChildren();
  for (const formula of config.prices) {
    const card = document.createElement("article");
    card.className = "formula-card";
    const time = document.createElement("p");
    time.className = "formula-time";
    time.textContent = formula.duration;
    const description = document.createElement("h3");
    description.textContent = formula.description;
    const offers = document.createElement("ul");
    for (const offer of formula.offers) {
      const item = document.createElement("li");
      const audience = document.createElement("span");
      audience.textContent = offer.audience;
      const price = document.createElement("strong");
      price.append(document.createTextNode(offer.basePrice === null ? "Sur devis" : `${formatEuro(offer.basePrice)} €`));
      if (offer.includedPhotos) {
        const photoNote = document.createElement("small");
        photoNote.textContent = `${offer.includedPhotos} photos retouchées incluses`;
        price.append(photoNote);
      }
      item.append(audience, price);
      offers.append(item);
    }
    const link = document.createElement("a");
    link.href = "#reservation";
    link.textContent = "Demander cette formule ↗";
    const travelNote = document.createElement("p");
    travelNote.className = "price-note";
    travelNote.textContent = config.travelRatePerKm
      ? `Déplacement : ${formatTravelRate(config.travelRatePerKm)} €/km parcouru`
      : "Déplacement inclus";
    card.append(time, description, offers, travelNote, link);
    formulaGrid.append(card);
  }

  const eventOffer = config.eventOffer;
  const eventCard = document.createElement("article");
  eventCard.className = "formula-card event-card";
  const eventTitle = document.createElement("p");
  eventTitle.className = "formula-time";
  eventTitle.textContent = eventOffer.title;
  const eventDescription = document.createElement("h3");
  eventDescription.textContent = eventOffer.description;
  const eventPrice = document.createElement("p");
  eventPrice.className = "event-price";
  const eventPriceText = document.createElement("strong");
  eventPriceText.textContent = eventOffer.priceLabel;
  eventPrice.append(eventPriceText);
  const eventDetailsText = document.createElement("p");
  eventDetailsText.className = "event-details";
  eventDetailsText.textContent = `${eventOffer.minimumDuration} · ${eventOffer.travelNote} · ${eventOffer.deliveryTime} · ${eventOffer.quoteNote}`;
  const eventLink = document.createElement("a");
  eventLink.href = "#reservation";
  eventLink.textContent = "Parlons de votre événement ↗";
  eventCard.append(eventTitle, eventDescription, eventPrice, eventDetailsText, eventLink);
  formulaGrid.append(eventCard);
  document.querySelector("#extra-photo-price").textContent = `${formatEuro(config.extraPhotoPrice)} €`;
  document.querySelector("#travel-surcharge-note").textContent = config.travelRatePerKm ? `${formatTravelRate(config.travelRatePerKm)} €/km parcouru` : "inclus";
  document.querySelector("#travel-option").textContent = config.travelRatePerKm
    ? `Je me déplace chez vous / sur le lieu de votre choix (${formatTravelRate(config.travelRatePerKm)} €/km parcouru)`
    : "Je me déplace chez vous / sur le lieu de votre choix (sans supplément)";
}

function renderGallery() {
  galleryGrid.replaceChildren();
  config.gallery.forEach((entry, index) => {
    const figure = document.createElement("figure");
    figure.className = "gallery-item";
    const button = document.createElement("button");
    button.className = "gallery-image-button";
    button.type = "button";
    button.setAttribute("aria-label", `Agrandir la photo : ${entry.alt}`);
    const image = document.createElement("img");
    image.src = entry.url;
    image.alt = entry.alt;
    image.loading = "lazy";
    button.append(image);
    const caption = document.createElement("figcaption");
    caption.textContent = `${String(index + 1).padStart(2, "0")} ${entry.caption}`;
    figure.append(button, caption);
    galleryGrid.append(figure);
  });
  const heroIndex = document.querySelector(".hero-index");
  if (heroIndex) heroIndex.textContent = `01 — ${String(config.gallery.length).padStart(2, "0")}`;
}

function renderSiteConfig() {
  renderPrices();
  renderGallery();
  const headline = document.querySelector("#hero-title");
  headline.textContent = config.headline;
  document.title = `${config.headline} — Ban Photo`;
  document.querySelector("#hero-subtitle").textContent = config.subtitle;
  document.querySelector("#availability-text").textContent = config.availabilityText;
  const announcement = document.querySelector("#announcement-banner");
  announcement.textContent = config.announcement;
  announcement.hidden = !config.announcement;
  document.querySelector("#contact-email").href = `mailto:${config.contactEmail}`;
  document.querySelector("#contact-email").textContent = config.contactEmail;
  document.querySelectorAll(".instagram-link, .booking-instagram, .footer-instagram").forEach((link) => {
    link.href = config.instagramUrl;
    link.hidden = !config.instagramUrl;
  });
  const description = document.querySelector('meta[name="description"]');
  description.content = `${config.headline}. ${config.subtitle} Réservation le week-end et pendant les vacances scolaires.`;
  updatePriceEstimate();
}

function dateAvailability(value) {
  if (!value) return "empty";
  const selectedDate = new Date(`${value}T12:00:00`);
  const weekday = selectedDate.getDay();
  if (weekday === 0 || weekday === 6) return "available";
  const duringSchoolHoliday = config.holidayPeriods.some(({ start, end }) => value >= start && value <= end);
  return duringSchoolHoliday ? "available" : "unavailable";
}

function updateDateFeedback() {
  const dateInputs = [...bookingForm.querySelectorAll('input[type="date"]')];
  dateInputs.forEach((input) => {
    input.min = new Date().toLocaleDateString("sv-SE");
    input.setCustomValidity("");
  });
  const selectedInputs = dateInputs.filter((input) => input.value);
  const unavailable = selectedInputs.filter((input) => dateAvailability(input.value) === "unavailable");
  if (unavailable.length) {
    unavailable.forEach((input) => input.setCustomValidity("Les séances sont proposées le week-end et pendant les vacances scolaires."));
    dateFeedback.textContent = "Cette date tombe en semaine et hors vacances scolaires. Merci de choisir une autre date. Les week-ends et les vacances scolaires sont possibles.";
    dateFeedback.classList.add("is-warning");
  } else if (selectedInputs.length) {
    dateFeedback.textContent = "Ces dates sont compatibles avec mes disponibilités habituelles ; elles restent à confirmer ensemble.";
    dateFeedback.classList.remove("is-warning");
  } else {
    dateFeedback.textContent = "";
    dateFeedback.classList.remove("is-warning");
  }
}

function selectedAudience() {
  const people = Number(peopleInput.value);
  if (typeSelect.value === "Couple") return "couple";
  if (typeSelect.value === "Famille") return "groupe";
  if (people === 1) return "solo";
  if (people === 2) return "couple";
  if (people >= 3 && people <= 5) return "groupe";
  return "inconnu";
}

function getEstimate() {
  const duration = durationSelect.value;
  const location = locationSelect.value;
  if (!typeSelect.value || !duration || !location) return "Choisissez une formule, une durée et un lieu pour afficher une estimation.";

  const travelRate = location === "deplacement" ? config.travelRatePerKm : 0;
  const travelText = travelRate ? `Déplacement : ${formatTravelRate(travelRate)} €/km parcouru, montant selon la distance` : "sans frais de déplacement";
  if (typeSelect.value === "evenementiel") {
    const selectedHours = Number(duration);
    const billableHours = Math.max(selectedHours, config.eventOffer.minimumDurationHours);
    const basePrice = billableHours * config.eventOffer.hourlyBasePrice;
    const minimumText = `À partir de ${formatEuro(basePrice)} € pour ${formatEuro(billableHours)} h minimum`;
    return `${minimumText} · ${travelText}`;
  }

  const formula = config.prices.find((item) => item.durationValue === duration);
  const offer = formula?.offers.find((item) => item.audienceKey === selectedAudience());
  if (!offer || offer.basePrice === null) {
    return `Sur devis · ${travelText}`;
  }
  return travelRate ? `${formatEuro(offer.basePrice)} € + ${travelText}` : `${formatEuro(offer.basePrice)} € · séance à Vaison-la-Romaine`;
}

function updatePriceEstimate() {
  priceEstimate.textContent = getEstimate();
}

function updateLocationFields() {
  const traveling = locationSelect.value === "deplacement";
  addressField.hidden = !traveling;
  addressInput.disabled = !traveling;
  addressInput.required = traveling;
  if (!traveling) addressInput.value = "";
  updatePriceEstimate();
}

function makeMailto(formData) {
  const labels = {
    nom: "Nom",
    email: "Adresse e-mail",
    telephone: "Téléphone",
    type_shooting: "Type de shooting",
    details_evenement: "Type et durée de l’événement",
    nombre_personnes: "Nombre de personnes",
    duree: "Durée souhaitée",
    mode_lieu: "Lieu du shooting",
    lieu: "Adresse du shooting",
    date_1: "Date souhaitée 1",
    date_2: "Date souhaitée 2",
    message: "Message",
    estimation_tarifaire: "Estimation du tarif"
  };
  const locationLabels = {
    client: "Les clients viennent à moi (Vaison-la-Romaine)",
    deplacement: `Je me déplace chez vous / sur le lieu de votre choix (${formatTravelRate(config.travelRatePerKm)} €/km parcouru)`
  };
  const details = [...formData.entries()]
    .filter(([, value]) => value !== "")
    .map(([key, value]) => `${labels[key] || key}: ${key === "mode_lieu" ? locationLabels[value] : value}`)
    .join("\n");
  const subject = encodeURIComponent("Demande de réservation — Ban Photo");
  const body = encodeURIComponent(details);
  return `mailto:${config.contactEmail}?subject=${subject}&body=${body}`;
}

function showMailFallback(formData) {
  const link = document.createElement("a");
  link.href = makeMailto(formData);
  link.textContent = "Ouvrir votre messagerie pour envoyer la demande";
  link.className = "mail-fallback";
  formStatus.replaceChildren(document.createTextNode("L’envoi en ligne n’est pas disponible. Vous pouvez aussi "), link, document.createTextNode("."));
}

async function loadRemoteConfig() {
  if (!CONFIG_SHEET_URL) return;
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3000);
  try {
    const response = await fetch(CONFIG_SHEET_URL, { signal: controller.signal, cache: "no-store" });
    if (!response.ok) throw new Error("La feuille n’a pas pu être chargée");
    const csv = await response.text();
    const overrides = parseOverrides(csv);
    resetConfig();
    applyOverrides(overrides);
    try {
      window.localStorage.setItem(CONFIG_CACHE_KEY, csv);
    } catch {
      // La configuration reste utilisable même si le navigateur bloque le stockage local.
    }
    renderSiteConfig();
  } catch {
    // La dernière configuration valide reste affichée ; sans cache, les valeurs intégrées sont conservées.
  } finally {
    clearTimeout(timeoutId);
  }
}

const cachedOverrides = readCachedOverrides();
if (cachedOverrides) applyOverrides(cachedOverrides);
renderSiteConfig();
const loadRemoteConfigPromise = loadRemoteConfig();
if (CONFIG_SHEET_URL) window.setInterval(() => loadRemoteConfig(), 300000);
document.querySelector("#current-year").textContent = new Date().getFullYear();
typeSelect.addEventListener("change", () => {
  const isEvent = typeSelect.value === "evenementiel";
  eventDetails.hidden = !isEvent;
  eventDetailsInput.disabled = !isEvent;
  updatePriceEstimate();
});
[durationSelect, peopleInput, locationSelect].forEach((input) => input.addEventListener("input", updatePriceEstimate));
[durationSelect, peopleInput].forEach((input) => input.addEventListener("change", updatePriceEstimate));
locationSelect.addEventListener("change", updateLocationFields);
bookingForm.querySelectorAll('input[type="date"]').forEach((input) => input.addEventListener("change", updateDateFeedback));
updateLocationFields();

bookingForm.addEventListener("submit", async (event) => {
  event.preventDefault();
  updateDateFeedback();
  formStatus.textContent = "";
  if (!bookingForm.reportValidity()) return;

  const formData = new FormData(bookingForm);
  formData.set("estimation_tarifaire", getEstimate());
  if (!config.formEndpoint) {
    showMailFallback(formData);
    return;
  }

  const submitButton = bookingForm.querySelector('button[type="submit"]');
  submitButton.disabled = true;
  submitButton.textContent = "Envoi en cours…";
  try {
    const response = await fetch(config.formEndpoint, {
      method: "POST",
      body: formData,
      headers: { Accept: "application/json" }
    });
    if (!response.ok) throw new Error("La demande n’a pas pu être envoyée.");
    bookingForm.reset();
    eventDetails.hidden = true;
    eventDetailsInput.disabled = false;
    updateLocationFields();
    updateDateFeedback();
    formStatus.textContent = "Merci pour votre demande ! Je vous répondrai rapidement pour confirmer les dates et les détails.";
  } catch {
    showMailFallback(formData);
  } finally {
    submitButton.disabled = false;
    submitButton.textContent = "Envoyer ma demande ↗";
  }
});

const galleryLightbox = document.querySelector("#gallery-lightbox");
const lightboxImage = document.querySelector("#gallery-lightbox-image");
const lightboxCaption = document.querySelector("#gallery-lightbox-caption");
galleryGrid.addEventListener("click", (event) => {
  const button = event.target.closest(".gallery-image-button");
  if (!button) return;
  const image = button.querySelector("img");
  lightboxImage.src = image.src;
  lightboxImage.alt = image.alt;
  lightboxCaption.textContent = button.closest("figure").querySelector("figcaption").textContent;
  galleryLightbox.showModal();
});
galleryLightbox.addEventListener("click", (event) => {
  if (event.target === galleryLightbox) galleryLightbox.close();
});
