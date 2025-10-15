let currentLang = 'rn';

function changeLanguage(lang) {
    currentLang = lang;
    
    // Mettre à jour les boutons de langue
    document.querySelectorAll('.lang-btn').forEach(btn => {
        btn.classList.remove('active');
        if (btn.getAttribute('data-lang') === lang) {
            btn.classList.add('active');
        }
    });

    // Mettre à jour le contenu
    renderContent();
}

function renderContent() {
    const data = translations[currentLang];
    const content = document.getElementById('content');
    
    let html = `
        <h1>${data.title}</h1>
        <div class="last-updated">${data.lastUpdated}</div>
        <div class="intro">${data.intro}</div>
    `;

    data.sections.forEach(section => {
        html += `<h2><i class="fas ${section.icon}"></i> ${section.title}</h2>`;
        html += `<p>${section.content}</p>`;

        if (section.list) {
            html += '<ul>';
            section.list.forEach(item => {
                html += `<li>${item}</li>`;
            });
            html += '</ul>';
        }

        if (section.extraContent) {
            html += `<p>${section.extraContent}</p>`;
        }

        if (section.moreContent) {
            html += `<p>${section.moreContent}</p>`;
        }

        if (section.highlight) {
            html += `<div class="highlight">${section.highlight}</div>`;
        }

        if (section.contact) {
            html += `
                <div class="contact-box">
                    <p><i class="fas fa-envelope"></i> <strong>Email:</strong> <a href="mailto:${section.contact.email}">${section.contact.email}</a></p>
                    <p><i class="fas fa-map-marker-alt"></i> <strong>${currentLang === 'rn' ? 'Aderesi' : currentLang === 'fr' ? 'Adresse' : currentLang === 'en' ? 'Address' : 'Dirección'}:</strong> ${section.contact.address}</p>
                    <p><i class="fas fa-clock"></i> <strong>${currentLang === 'rn' ? 'Amasaha yo gukora' : currentLang === 'fr' ? 'Heures d\'ouverture' : currentLang === 'en' ? 'Business Hours' : 'Horario'}:</strong> ${section.contact.hours}</p>
                </div>
            `;
        }
    });

    content.innerHTML = html;
    content.classList.add('fade-transition');
    
    // Retirer la classe après l'animation
    setTimeout(() => {
        content.classList.remove('fade-transition');
    }, 400);
}

// Initialiser le contenu au chargement
renderContent();