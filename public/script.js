const nameBox = document.querySelector('.name');
const targetImage = document.querySelector('.image-container img');

const colorClasses = ['name--white', 'name--red', 'name--blue', 'name--green', 'name--yellow'];
let currentColorIndex = 0;

function cycleColor() {
  if (!nameBox) {
    return;
  }

  nameBox.classList.remove(colorClasses[currentColorIndex]);
  currentColorIndex = (currentColorIndex + 1) % colorClasses.length;
  nameBox.classList.add(colorClasses[currentColorIndex]);
}

if (nameBox) {
  nameBox.addEventListener('click', cycleColor);
  nameBox.addEventListener('keydown', (event) => {
    if (event.key === 'Enter' || event.key === ' ') {
      event.preventDefault();
      cycleColor();
    }
  });
}

let galleryImages = [
  'ekre-valituim-meeskandidaat-v0-v4rm9023whma1(1).jpg',
  '2.jpg',
  '33.jpg'
];
let galleryIndex = galleryImages.length > 1 ? 1 : 0;

function setGalleryImages(images) {
  if (!Array.isArray(images) || !images.length) {
    return;
  }

  galleryImages = images;
  galleryIndex = images.length > 1 ? 1 : 0;

  if (targetImage) {
    targetImage.src = `images/${galleryImages[0]}`;
  }
}

if (targetImage) {
  targetImage.addEventListener('click', () => {
    if (!galleryImages.length) {
      return;
    }

    targetImage.style.opacity = '0';

    setTimeout(() => {
      targetImage.src = `images/${galleryImages[galleryIndex]}`;
      galleryIndex = (galleryIndex + 1) % galleryImages.length;
      targetImage.style.opacity = '1';
    }, 200);
  });
}

const summaryText = document.querySelector('#professional_summary_text');
const careerObjectivesText = document.querySelector('#career_objectives_text');
const languagesList = document.querySelector('#languagesList');
const skillsList = document.querySelector('#skillsList');
const contactList = document.querySelector('#contactList');
const workExperienceSection = document.querySelector('.work_experience');
const educationSection = document.querySelector('.education');
const achievementsSection = document.querySelector('.key_achievements');
const digitalMarketingAnalyticsList = document.querySelector('#digital_marketing_analytics');
const businessGrowthPartnershipsList = document.querySelector('#business_growth_partnerships');
const marketingStrategyLeadershipList = document.querySelector('#marketing_strategy_leadership');

function renderList(listElement, items = []) {
  if (!listElement || !Array.isArray(items)) {
    return;
  }

  listElement.innerHTML = '';

  items.forEach((item) => {
    const li = document.createElement('li');
    li.textContent = item;
    listElement.appendChild(li);
  });
}

function renderContact(contact = {}) {
  if (!contactList) {
    return;
  }

  contactList.innerHTML = '';

  const contactItems = [
    { label: 'Email', value: contact.email, href: contact.email ? `mailto:${contact.email}` : null },
    { label: 'Phone', value: contact.phone, href: contact.phone ? `tel:${contact.phone}` : null },
    { label: 'LinkedIn', value: contact.linkedin, href: contact.linkedin },
    { label: 'CV Keskus', value: contact.cv, href: contact.cv },
    { label: 'Location', value: contact.location }
  ];

  contactItems.forEach((item) => {
    if (!item.value) {
      return;
    }

    const li = document.createElement('li');

    if (item.href) {
      const link = document.createElement('a');
      link.href = item.href;
      link.textContent = item.value;
      li.append(`${item.label}: `, link);
    } else {
      li.textContent = `${item.label}: ${item.value}`;
    }

    contactList.appendChild(li);
  });
}

function clearSectionChildren(section) {
  if (!section) {
    return;
  }

  while (section.children.length > 1) {
    section.removeChild(section.lastElementChild);
  }
}

function renderWorkExperience(workItems = []) {
  if (!workExperienceSection) {
    return;
  }

  clearSectionChildren(workExperienceSection);

  workItems.forEach((item) => {
    const entry = document.createElement('div');
    entry.classList.add('work-entry');

    const role = document.createElement('h3');
    role.className = 'sub_title';
    role.textContent = item.role;

    const meta = document.createElement('h4');
    meta.className = 'subsub_title';
    meta.textContent = `${item.company} | ${item.period}`;

    const list = document.createElement('ul');
    renderList(list, item.highlights);

    entry.append(role, meta, list);
    workExperienceSection.appendChild(entry);
  });
}

function renderEducation(educationItems = []) {
  if (!educationSection) {
    return;
  }

  clearSectionChildren(educationSection);

  educationItems.forEach((item) => {
    const entry = document.createElement('div');
    entry.classList.add('education-entry');

    const degree = document.createElement('h3');
    degree.className = 'sub_title';
    degree.textContent = item.degree;

    const meta = document.createElement('h4');
    meta.className = 'subsub_title';
    meta.textContent = `${item.institution} | ${item.period}`;

    const list = document.createElement('ul');
    renderList(list, item.highlights);

    entry.append(degree, meta, list);
    educationSection.appendChild(entry);
  });
}

function renderAchievements(achievements = []) {
  if (!achievementsSection) {
    return;
  }

  clearSectionChildren(achievementsSection);

  achievements.forEach((item) => {
    const entry = document.createElement('div');
    entry.classList.add('achievement-entry');

    const title = document.createElement('h3');
    title.className = 'sub_title';
    title.textContent = item.title;

    const desc = document.createElement('p');
    desc.textContent = item.description;

    entry.append(title, desc);
    achievementsSection.appendChild(entry);
  });
}

function renderCoreSkills(coreSkills = {}) {
  renderList(digitalMarketingAnalyticsList, coreSkills.digital_marketing_analytics);
  renderList(businessGrowthPartnershipsList, coreSkills.business_growth_partnerships);
  renderList(marketingStrategyLeadershipList, coreSkills.marketing_strategy_leadership);
}

function hydrateProfile(data) {
  if (!data || !data.profile) {
    return;
  }

  const { profile } = data;

  if (summaryText && profile.professionalSummary) {
    summaryText.textContent = profile.professionalSummary;
  }

  if (careerObjectivesText && profile.careerObjectives) {
    careerObjectivesText.textContent = profile.careerObjectives;
  }

  renderList(languagesList, profile.languages);
  renderList(skillsList, profile.skills);
  renderContact(profile.contact);
  renderCoreSkills(profile.coreSkills);

  renderWorkExperience(data.workExperience);
  renderEducation(data.education);
  renderAchievements(data.achievements);

  if (profile.name && nameBox) {
    nameBox.setAttribute('aria-label', profile.name);
    nameBox.setAttribute('title', profile.name);
  }

  if (Array.isArray(profile.profileImages) && profile.profileImages.length) {
    setGalleryImages(profile.profileImages);
  }

  if (profile.name) {
    document.title = `CV ${profile.name}`;
  }
}

async function loadProfileData() {
  try {
    if (typeof window !== 'undefined' && window.__CV__ && Object.keys(window.__CV__).length) {
      hydrateProfile(window.__CV__);
      return;
    }

    const response = await fetch('data.json');

    if (!response.ok) {
      throw new Error('Unable to load profile data');
    }

    const data = await response.json();
    hydrateProfile(data);
  } catch (error) {
    console.error('Failed to load profile data:', error);
  }
}

document.addEventListener('DOMContentLoaded', loadProfileData);
