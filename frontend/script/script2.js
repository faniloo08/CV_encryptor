// Default CV data (fallback)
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

// Load data from localStorage
function loadData() {
    const stored = localStorage.getItem('cv-data');
    if (stored) {
        cvData = JSON.parse(stored);
    }
    renderCV();
}


// Render CV
function renderCV() {
    document.getElementById('cv-title').textContent = cvData.title;
    document.getElementById('cv-description').textContent = cvData.description;
    
    // Render experiences
    const expList = document.getElementById('experiences-list');
    expList.innerHTML = cvData.experiences.map(exp => `
        <div class="experience-item">
            <div class="experience-header">${exp.title.toUpperCase()} - ${exp.company}</div>
            <div class="experience-period">${exp.period}</div>
            <ul class="experience-missions">
                ${exp.missions.map(m => `<li>${m}</li>`).join('')}
            </ul>
        </div>
    `).join('');

    // Render formations
    const formList = document.getElementById('formations-list');
    formList.innerHTML = cvData.formations.map(form => `
        <div class="formation-item">
            <div class="formation-title">${form.title}</div>
            <div class="formation-school">${form.school}</div>
            <div class="formation-year">${form.year}</div>
        </div>
    `).join('');

    // Render tools - alternate colors
    const toolsList = document.getElementById('tools-list');
    toolsList.innerHTML = cvData.tools.map((tool, idx) => `
        <div class="tool-tag ${idx % 2 === 0 ? 'purple' : 'yellow'}">${tool}</div>
    `).join('');
}

async function downloadPDF(event) {
    const btn = event.target;
    const originalText = btn.innerHTML;

    // Loader + block clics
    btn.innerHTML = '⏳ Génération du PDF...';
    btn.disabled = true;

    try {
        const element = document.getElementById('cv-content');
        // 1. Ciblez l'élément à modifier
        const cvHeader = document.querySelector('.cv-header');

        const options = {
            // AJUSTEMENT DE MARGE : Marge gauche augmentée pour centrage
            margin: [17, 7, 12, 7], // Augmenter la marge top (20mm)
            filename: 'CV_Bnj_Profil.pdf',
            image: { type: 'jpeg', quality: 1.0 },
            html2canvas: { scale: 3, useCORS: true },
            jsPDF: { unit: 'mm', format: 'a4', orientation: 'portrait' },
            pagebreak: { mode: ['css'] } // 'css' est généralement plus fiable que ['css', 'legacy']
        };

        // Démarre la génération PDF
        await html2pdf().from(element).set(options).save();

        //FORCEZ la suppression du padding-top via style JavaScript (Syntaxe CamelCase)
        // Ceci écrase le padding-top de 40px pour la capture PDF.
        cvHeader.style.paddingTop = '0px !important';

        // Succès ✅
        btn.innerHTML = '✅ PDF téléchargé !';

        setTimeout(() => {
            btn.innerHTML = originalText;
            btn.disabled = false;
        }, 2000);

    } catch (err) {
        console.error('Erreur génération PDF :', err);

        alert('❌ Erreur lors de la génération du PDF. Veuillez réessayer.');

        btn.innerHTML = originalText;
        btn.disabled = false;
    }
}

// Go back to editor
function goToEditor() {
    // In a real scenario, this would navigate to the editor page
    window.location.href = 'CV-editor.html';
}

// Initialize on load
loadData();