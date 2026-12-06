const formatNumber = (value) => {
  const parsed = Number(value);
  return Number.isFinite(parsed) ? parsed.toLocaleString("en-US") : value;
};

const formatCurrency = (value) =>
  new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
    maximumFractionDigits: 0,
  }).format(value);

const setText = (selector, value, fallback) => {
  document.querySelectorAll(selector).forEach((element) => {
    element.textContent = value || fallback || element.dataset.fallback || "";
  });
};

const renderPhotos = (photos) => {
  const gallery = document.querySelector("[data-gallery]");
  if (!photos.length) return;

  gallery.replaceChildren();
  photos.forEach((photo) => {
    const image = document.createElement("img");
    image.src = photo.src;
    image.alt = photo.alt;
    image.loading = "lazy";
    gallery.append(image);
  });
};

const renderFeatures = (features) => {
  if (!features.length) return;

  const section = document.querySelector("[data-features]");
  const list = document.querySelector("[data-features-list]");
  features.forEach((feature) => {
    const item = document.createElement("li");
    item.textContent = feature;
    list.append(item);
  });
  section.hidden = false;
};

const renderContact = (property) => {
  const link = document.querySelector("[data-contact-link]");
  const status = document.querySelector("[data-contact-status]");
  if (property.contactEmail) {
    link.href = `mailto:${property.contactEmail}`;
  } else if (property.contactPhone) {
    link.href = `tel:${property.contactPhone.replace(/[^\d+]/g, "")}`;
  } else {
    return;
  }

  status.hidden = true;
  link.hidden = false;
};

const renderAssessment = (assessment) => {
  if (!assessment || !assessment.history?.length) return;

  const history = document.querySelector("[data-assessment-history]");
  assessment.history.forEach((record) => {
    const row = document.createElement("tr");
    [record.year, record.landValue, record.dwellingValue, record.improvementValue,
      record.exemptionAmount, record.totalValue].forEach((value, index) => {
      const cell = document.createElement("td");
      cell.textContent = index === 0 ? value : formatCurrency(value);
      row.append(cell);
    });
    history.append(row);
  });

  document.querySelector("[data-assessment-as-of]").textContent = assessment.asOf;
  document.querySelector("[data-taxes-payable]").textContent = assessment.taxesPayable;
  document.querySelector("[data-assessment-source]").href = assessment.sourceUrl;
  document.querySelector("[data-assessment]").hidden = false;
};

fetch("./property.json")
  .then((response) => {
    if (!response.ok) throw new Error(`Could not load property details (${response.status}).`);
    return response.json();
  })
  .then((property) => {
    const cityState = [property.city, property.state].filter(Boolean).join(", ");
    const fullAddress = [property.address, cityState, property.postalCode].filter(Boolean).join(", ");
    const mapUrl = `https://maps.google.com/?q=${encodeURIComponent(fullAddress)}`;

    setText('[data-field="address"]', property.address);
    setText('[data-field="city-state"]', cityState);
    setText('[data-field="full-address"]', fullAddress);
    setText('[data-field="description"]', property.description);
    setText('[data-field="status"]', property.status);
    setText('[data-field="price"]', property.price);
    setText('[data-field="propertyType"]', property.propertyType);
    setText('[data-field="bedrooms"]', property.bedrooms ? `${property.bedrooms}` : "");
    setText('[data-field="bathrooms"]', property.bathrooms ? `${property.bathrooms}` : "");
    const squareFeet = property.squareFeet ? `${formatNumber(property.squareFeet)} sq ft` : "";
    const basementSquareFeet = Number(property.finishedBasementSquareFeet);
    const squareFeetWithBasement = squareFeet && Number.isFinite(basementSquareFeet) && basementSquareFeet > 0
      ? `${squareFeet} (includes ${formatNumber(basementSquareFeet)} sq ft finished basement)`
      : squareFeet;
    setText('[data-field="squareFeet"]', squareFeetWithBasement);
    setText('[data-field="lotSize"]', property.lotSize);
    setText('[data-field="yearBuilt"]', property.yearBuilt);
    setText('[data-field="parking"]', property.parking);
    document.querySelector("[data-map-link]").href = mapUrl;
    renderPhotos(property.photos || []);
    renderFeatures(property.features || []);
    renderContact(property);
    renderAssessment(property.assessment);
  })
  .catch((error) => {
    console.error("Unable to load property details:", error);
  });
