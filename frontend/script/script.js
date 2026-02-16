// Initialize with default data
let cvData = {
    title: "GROWTH HACKER",
    description: "Spécialisée en affiliation, gestion de partenariats avec une forte connaissance en Marketing Digital (Campagne PPC, growth hacking), je possède une bonne base en gestion de projet et de l'expérience en prospection à l'échelle internationale, conception de stratégie emailing, création de visuels et analyse de données/Génération de Lead.",
    experiences: [
        {
            title: "ASSISTANTE MARKETING",
            company: "TAB FRANCE",
            period: "Novembre 2024 - Aujourd'hui",
            missions: [
                "Mise en place de stratégie et création de contenu sur les réseaux sociaux.",
                "Mise en place de campagnes de prospection.",
                "Mise en œuvre et suivi des actions marketing."
            ]
        },
        {
            title: "APPOINTMENT SETTER",
            company: "COACH ADE",
            period: "Avril 2024 - Aujourd'hui",
            missions: [
                "Engagement des conversations sur les réseaux sociaux.",
                "Qualification des prospects.",
                "Prise de rendez-vous.",
                "Mise en place des automatisations Marketing.",
                "Mise en place campagne d'emailing."
            ]
        },
        {
            title: "LEAD GENERATION MANAGER",
            company: "SBDR",
            period: "Août 2024 - Avril 2025",
            missions: [
                "Prospection et recherche de lead.",
                "Qualification des leads.",
                "Création et gestion de base de données."
            ]
        },
        {
            title: "RESPONSABLE MAILING",
            company: "EDNA",
            period: "Septembre 2024 - Novembre 2024",
            missions: [
                "Mise en place de stratégies de mailing.",
                "Création et gestion de bases de données.",
                "Analyse et optimisation des campagnes."
            ]
        },
        {
            title: "SETTER",
            company: "SETTERPRENEUR",
            period: "Novembre 2023 - Octobre 2024",
            missions: [
                "Engagement des conversations sur les réseaux sociaux.",
                "Qualification des prospects.",
                "Prise de rendez-vous"
            ]
        },
        {
            title: "INTERNATIONAL TRAFFIC MANAGER",
            company: "KONTIKI SERVICE",
            period: "2019 - 2023",
            missions: [
                "Création de campagnes emailing.",
                "Monétisation et Gestion de bases de données emailing par des campagnes d'affiliation.",
                "Prospection, Développement et animation d'un réseau d'affiliés internationaux et de nouveaux partenaires.",
                "Chargée de former et de coacher des juniors.",
                "Création de support de formation.",
                "Suivi de facturations de chaque campagne emailing."
            ]
        }
    ],
    formations: [
        {
            title: "Master II en Gestion (Entrepreneuriat et Gestion de Projet)",
            school: "Université d'Antananarivo",
            year: "2022"
        },
        {
            title: "Licence en Gestion (Marketing et commerce internationale)",
            school: "Université d'Antananarivo",
            year: "2019"
        }
    ],
    tools: [
        "Mailchimp", "lemlist", "Pharow", "Waalaxy", "Canva", "smartlead",
        "sales navigator", "epigeon", "Kit HTML", "Expert Sender", "Beefree",
        "midjourney", "Microsoft Office", "Suite Google", "Notion", "EventBrite"
    ]
};

let editingexp = false;
let editingtool = false;
let editingform = false;

// Load data from localStorage
function init() {
    const stored = localStorage.getItem('cv-data');
    if (stored) {
        cvData = JSON.parse(stored);
    }
    
    document.getElementById('input-title').value = cvData.title;
    document.getElementById('input-description').value = cvData.description;
    renderEditorLists();
}

// Save data
function saveData() {
    localStorage.setItem('cv-data', JSON.stringify(cvData));
    showSuccess();
}


// Show success message
function showSuccess() {
    const msg = document.getElementById('success-message');
    msg.classList.add('show');
    setTimeout(() => {
        msg.classList.remove('show');
    }, 3000);
}

// Render editor lists
function renderEditorLists() {
    // Experiences
    const expItems = document.getElementById('experiences-items');
    if (cvData.experiences.length === 0) {
        expItems.innerHTML = '<div class="empty-state">Aucune expérience ajoutée</div>';
    } else {
        expItems.innerHTML = cvData.experiences.map((exp, idx) => `
            <div class="item-card">
                <div class="item-card-content">
                    <strong>${exp.title}</strong>
                    <small>${exp.company} · ${exp.period}</small>
                </div>
                <button class="edit-btn" onclick="editExperience(${idx})">✏️ Modifier</button>
                <button class="delete-btn" onclick="deleteExperience(${idx})">🗑️ Supprimer</button>
            </div>
        `).join('');
    }

    // Formations
    const formItems = document.getElementById('formations-items');
    if (cvData.formations.length === 0) {
        formItems.innerHTML = '<div class="empty-state">Aucune formation ajoutée</div>';
    } else {
        formItems.innerHTML = cvData.formations.map((form, idx) => `
            <div class="item-card">
                <div class="item-card-content">
                    <strong>${form.title}</strong>
                    <small>${form.school} · ${form.year}</small>
                </div>
                <button class="edit-btn" onclick="editFormation(${idx})">✏️ Modifier</button>
                <button class="delete-btn" onclick="deleteFormation(${idx})">🗑️ Supprimer</button>
            </div>
        `).join('');
    }

    // Tools
    const toolItems = document.getElementById('tools-items');
    if (cvData.tools.length === 0) {
        toolItems.innerHTML = '<div class="empty-state">Aucun outil ajouté</div>';
    } else {
        toolItems.innerHTML = cvData.tools.map((tool, idx) => `
            <div class="item-card">
                <div class="item-card-content">${tool}</div>
                <button class="edit-btn" onclick="editTool(${idx})">✏️ Modifier</button>
                <button class="delete-btn" onclick="deleteTool(${idx})">🗑️ Supprimer</button>
            </div>
        `).join('');
    }
}

// Tab switching
function switchTab(tabName) {
    document.querySelectorAll('.tab').forEach(tab => tab.classList.remove('active'));
    document.querySelectorAll('.tab-content').forEach(content => content.classList.remove('active'));
    
    event.target.classList.add('active');
    document.getElementById(`tab-${tabName}`).classList.add('active');
}

// Update general info
async function updateGeneralInfo() {
    cvData.title = document.getElementById('input-title').value;
    cvData.description = document.getElementById('input-description').value;
    await saveData();
}

// Add experience
async function addExperience() {
    const title = document.getElementById('exp-title').value.trim();
    const company = document.getElementById('exp-company').value.trim();
    const period = document.getElementById('exp-period').value.trim();
    const missions = document.getElementById('exp-missions').value.split('\n').filter(m => m.trim()).map(m => m.trim());

    if (title && company && period) {
        cvData.experiences.unshift({title, company, period, missions});
        await saveData();
        renderEditorLists();

        editingexp = false; // ✅ Fin édition
        
        document.getElementById('exp-title').value = '';
        document.getElementById('exp-company').value = '';
        document.getElementById('exp-period').value = '';
        document.getElementById('exp-missions').value = '';
    }
}

// Edit expérience
async function editExperience(index) {

    if (editingexp) {
        alert("Vous avez déjà une modification en cours !");
        return;
    }

    editingexp = true; // ✅ Active lock édition

    const exp = cvData.experiences[index];

    document.getElementById('exp-title').value = exp.title;
    document.getElementById('exp-company').value = exp.company;
    document.getElementById('exp-period').value = exp.period;
    document.getElementById('exp-missions').value = exp.missions.join('\n');

    // ⚠️ Utilisateur doit RE-enregistrer pour valider
    cvData.experiences.splice(index, 1);
    await saveData();
    renderEditorLists();
}


// Delete experience
async function deleteExperience(idx) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette expérience ?')) {
        cvData.experiences.splice(idx, 1);
        await saveData();
        renderEditorLists();
    }
}

// Add formation
async function addFormation() {
    const title = document.getElementById('form-title').value.trim();
    const school = document.getElementById('form-school').value.trim();
    const year = document.getElementById('form-year').value.trim();

    if (title && school && year) {
        cvData.formations.unshift({title, school, year});
        await saveData();
        renderEditorLists();

        editingform = false; // ✅ Fin édition
        
        document.getElementById('form-title').value = '';
        document.getElementById('form-school').value = '';
        document.getElementById('form-year').value = '';
    }
}

// Edit formation
async function editFormation(index) {
    if (editingform) {
        alert("Vous avez déjà une modification en cours !");
        return;
    }

    editingform = true; // ✅ Active lock édition

    const form = cvData.formations[index];

    document.getElementById('form-title').value = form.title;
    document.getElementById('form-school').value = form.school;
    document.getElementById('form-year').value = form.year;

    cvData.formations.splice(index, 1);
    await saveData();
    renderEditorLists();
}

// Delete formation
async function deleteFormation(idx) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cette formation ?')) {
        cvData.formations.splice(idx, 1);
        await saveData();
        renderEditorLists();
    }
}

// Add tool
async function addTool() {
    const name = document.getElementById('tool-name').value.trim();

    if (name) {
        cvData.tools.push(name);
        await saveData();
        renderEditorLists();

        editingtool = false; // ✅ Fin édition

        document.getElementById('tool-name').value = '';
    }
}


// Edit tool
async function editTool(index) {
    if (editingtool) {
        alert("Vous avez déjà une modification en cours !");
        return;
    }

    editingtool = true; // ✅ Active lock édition
    const tool = cvData.tools[index];

    document.getElementById('tool-name').value = tool;

    cvData.tools.splice(index, 1);
    await saveData();
    renderEditorLists();
}

// Delete tool
async function deleteTool(idx) {
    if (confirm('Êtes-vous sûr de vouloir supprimer cet outil ?')) {
        cvData.tools.splice(idx, 1);
        await saveData();
        renderEditorLists();
    }
}

// Open CV page
function openCVPage() {
    // Open the CV template page
    window.location.href = "CV-template.html";
}

function openCryptoPopup(e) {
    // Empêche que le clic sur le bouton atteigne le document et ferme la popup
    if (e && e.stopPropagation) e.stopPropagation();

    const popup = document.getElementById('crypto-popup');
    popup.style.display = 'flex';
}

// Fermer la popup si clic en dehors
document.addEventListener("click", (event) => {
    const popup = document.getElementById("crypto-popup");
    const box = document.querySelector(".popup-box");

    if (popup.style.display === "flex" && !box.contains(event.target)) {
        popup.style.display = "none";
    }
});




// --- util: hash file for caching (simple) ---
async function hashFile(file) {
  const buf = await file.arrayBuffer();
  const hashBuffer = await crypto.subtle.digest('SHA-256', buf);
  const hashArray = Array.from(new Uint8Array(hashBuffer));
  return hashArray.map(b => b.toString(16).padStart(2, '0')).join('');
}

// --- convert all pages of a PDF File to base64 images ---
async function pdfFileToBase64Images(file, maxPages = 20, scale = 2) {
  const pdfjsLib = window['pdfjs-dist/build/pdf'];
  pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/2.14.305/pdf.worker.min.js';

  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjsLib.getDocument({ data: arrayBuffer }).promise;

  const totalPages = Math.min(pdf.numPages, maxPages);
  const images = [];
  for (let i = 1; i <= totalPages; i++) {
    const page = await pdf.getPage(i);
    const viewport = page.getViewport({ scale });
    const canvas = document.createElement('canvas');
    canvas.width = viewport.width;
    canvas.height = viewport.height;
    const ctx = canvas.getContext('2d');

    await page.render({ canvasContext: ctx, viewport }).promise;
    // Convert canvas to base64 data URL (png)
    const dataUrl = canvas.toDataURL('image/png');
    images.push(dataUrl);
  }
  return images;
}

// --- send images to backend (single request) ---
async function sendImagesToBackend(imagesBase64, hints = "") {
  const response = await fetch("https://cv-encryptor.onrender.com/api/extract-images", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ imagesBase64, hints })
  });

  if (!response.ok) {
    const text = await response.text();
    throw new Error("Backend error: " + text);
  }
  return await response.json();
}

// --- main processCV (replaces previous) ---
async function processCV() {
  const fileInput = document.getElementById("cv-file");
  const file = fileInput?.files?.[0];
  const status = document.getElementById("ocr-status");
  if (!file) return alert("Veuillez sélectionner un CV PDF");

  try {
    status.style.display = "block";
    status.textContent = "🔁 Vérification du cache...";

    // cache: compute file hash to avoid re-processing same PDF
    const fileHash = await hashFile(file);
    const prevHash = localStorage.getItem("cv-file-hash");
    if (prevHash === fileHash) {
      status.textContent = "✅ Ce fichier a déjà été traité.";
      const stored = localStorage.getItem("cv-data");
      if (stored) {
        cvData = JSON.parse(stored);
        renderEditorLists();
        return alert("✅ Récupéré depuis le cache local.");
      }
    }

    status.textContent = "📄 Conversion PDF → images (toutes les pages)...";
    // convert all pages (limit pages to protect quota; adjust maxPages if you want)
    const images = await pdfFileToBase64Images(file, /*maxPages=*/ 25, /*scale=*/ 2);
    status.textContent = `📤 Envoi de ${images.length} images au backend...`;

    // optional: add short hint to improve extraction
    const hints = "Langue: fr. Garder l'ordre des expériences comme dans le CV.";

    // call backend (single call)
    const result = await sendImagesToBackend(images, hints);

    // result.data contains the parsed JSON as per server
    if (!result || !result.data) {
      console.error("Invalid result:", result);
      throw new Error("Extraction invalide");
    }

    cvData = result.data;
    localStorage.setItem("cv-data", JSON.stringify(cvData));
    localStorage.setItem("cv-file-hash", fileHash);
    renderEditorLists();

    status.textContent = "✅ Extraction terminée. CV mis à jour.";
    // optionally navigate to template (same tab)
    window.location.href = "https://cv-encryptor.vercel.app/template";

  } catch (err) {
    console.error(err);
    status.textContent = "❌ Erreur lors du traitement.";
    alert("Erreur: " + (err.message || err));
  }
}


// Initialize editor
init();