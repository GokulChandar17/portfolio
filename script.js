document.addEventListener('DOMContentLoaded', () => {
    const startScreen = document.getElementById('start-screen');
    const mapScreen = document.getElementById('map-screen');
    const detailScreen = document.getElementById('detail-screen');

    const startBtn = document.getElementById('start-button');
    const skillsBtn = document.getElementById('skills-btn');
    const expBtn = document.getElementById('exp-btn');
    const eduBtn = document.getElementById('edu-btn');
    const contactBtn = document.getElementById('contact-btn');

    const backBtn = document.getElementById('back-btn');

    const dialogBox = document.getElementById('dialog-box');
    const dialogText = document.getElementById('dialog-text');
    const dialogYes = document.getElementById('dialog-yes');
    const dialogNo = document.getElementById('dialog-no');

    let currentSection = null;

    // Helper to enter game
    function enterGame() {
        startScreen.classList.add('hidden');
        mapScreen.classList.remove('hidden');
    }

    function warpTo(section) {
        startScreen.classList.add('hidden');
        detailScreen.classList.remove('hidden');
        // Map remains hidden (default) or we ensure it's hidden
        mapScreen.classList.add('hidden');
        showDetails(section);
    }

    // Start Menu
    startBtn.addEventListener('click', enterGame);
    skillsBtn.addEventListener('click', () => warpTo('skills'));
    expBtn.addEventListener('click', () => warpTo('experience'));
    if (eduBtn) eduBtn.addEventListener('click', () => warpTo('education'));
    contactBtn.addEventListener('click', () => warpTo('contact'));

    // Map Interactions
    const locations = document.querySelectorAll('.map-location');
    locations.forEach(loc => {
        loc.addEventListener('click', () => {
            const section = loc.getAttribute('data-section');
            currentSection = section;
            showDialog(section);
        });
    });

    function showDialog(section) {
        let message = "";
        switch (section) {
            case 'about':
                message = "You are in Pallet Town. This is where your journey began. Do you want to see your Bio?";
                break;
            case 'techStack':
                message = "Welcome to Oak's Lab! Here we study Pokémon types. Check your Tech Stack?";
                break;
            case 'skills':
                message = "You've entered the Gym! The Leader is tough. Show your Skills Mastery?";
                break;
            case 'tools':
                message = "You opened the Pokédex! It records data. Check your Tools?";
                break;
            case 'languages':
                message = "You are in the Safari Zone! Check Languages?";
                break;
            case 'education':
                message = "You are challenging the Elite Four! View your Hall of Fame (Education & Certs)?";
                break;
            default:
                message = "A wild bug appeared!";
        }
        dialogText.textContent = message;
        dialogBox.style.display = 'block';
    }

    dialogYes.addEventListener('click', () => {
        if (currentSection) {
            showDetails(currentSection);
            dialogBox.style.display = 'none';
            mapScreen.classList.add('hidden');
            detailScreen.classList.remove('hidden');
        }
    });

    dialogNo.addEventListener('click', () => {
        dialogBox.style.display = 'none';
        currentSection = null;
    });

    backBtn.addEventListener('click', () => {
        detailScreen.classList.add('hidden');
        // Always return to Map from Details
        mapScreen.classList.remove('hidden');
        currentSection = null;
    });

    function showDetails(section) {
        const title = document.getElementById('detail-title');
        const content = document.getElementById('detail-content');

        // Clear previous
        content.innerHTML = '';

        // Set title
        title.textContent = section.toUpperCase();

        // Render content based on section
        if (section === 'about') {
            if (portfolioData.about) {
                portfolioData.about.forEach(line => {
                    const p = document.createElement('p');
                    p.textContent = line;
                    content.appendChild(p);
                });
            }
        } else if (section === 'languages') {
            if (portfolioData.languages) {
                const ul = document.createElement('ul');
                portfolioData.languages.forEach(lang => {
                    const li = document.createElement('li');
                    li.textContent = lang;
                    ul.appendChild(li);
                });
                content.appendChild(ul);
            }
        } else if (section === 'techStack') { // Array of objects {name, type, level}
            const ul = document.createElement('ul');
            if (portfolioData.techStack) {
                portfolioData.techStack.forEach(tech => {
                    const li = document.createElement('li');
                    li.innerHTML = `<strong>${tech.name}</strong> (${tech.type}) - Lvl ${tech.level}`;
                    ul.appendChild(li);
                });
            }
            content.appendChild(ul);
        } else if (section === 'skills') { // Array of strings
            const ul = document.createElement('ul');
            if (portfolioData.skills) {
                portfolioData.skills.forEach(skill => {
                    const li = document.createElement('li');
                    li.textContent = skill;
                    ul.appendChild(li);
                });
            }
            content.appendChild(ul);
        } else if (section === 'tools') { // Array of strings
            const ul = document.createElement('ul');
            if (portfolioData.tools) {
                portfolioData.tools.forEach(tool => {
                    const li = document.createElement('li');
                    li.textContent = tool;
                    ul.appendChild(li);
                });
            }
            content.appendChild(ul);
        } else if (section === 'education') { // Combined Education and Certs
            if (portfolioData.education) {
                const h3 = document.createElement('h3');
                h3.textContent = "Education";
                h3.style.fontSize = '1.2rem';
                h3.style.marginBottom = '10px';
                content.appendChild(h3);
                portfolioData.education.forEach(edu => {
                    const div = document.createElement('div');
                    div.style.marginBottom = '15px';
                    div.innerHTML = `
                    <p style="font-weight:bold;">${edu.degree}</p>
                    <p>${edu.institution} | ${edu.duration}</p>
                    <p>${edu.score}</p>
                `;
                    content.appendChild(div);
                });
            }
            if (portfolioData.certificates) {
                const h3 = document.createElement('h3');
                h3.textContent = "Certifications";
                h3.style.marginTop = '20px';
                h3.style.marginBottom = '10px';
                h3.style.fontSize = '1.2rem';
                content.appendChild(h3);
                const ul = document.createElement('ul');
                portfolioData.certificates.forEach(cert => {
                    const li = document.createElement('li');
                    li.textContent = cert;
                    ul.appendChild(li);
                });
                content.appendChild(ul);
            }
        } else if (section === 'experience') {
            if (portfolioData.experience) {
                portfolioData.experience.forEach(job => {
                    const div = document.createElement('div');
                    div.style.marginBottom = '25px';
                    div.style.borderBottom = '1px dashed #333';
                    div.style.paddingBottom = '15px';
                    div.innerHTML = `
                     <h3>${job.role}</h3>
                     <p style="margin:5px 0;"><strong>${job.company}</strong> | ${job.location}</p>
                     <p style="margin:5px 0;"><em>${job.duration}</em></p>
                     <p style="margin-top:10px;">${job.description}</p>
                 `;

                    if (job.achievements) {
                        const achHeader = document.createElement('p');
                        achHeader.innerHTML = '<strong>Key Achievements:</strong>';
                        achHeader.style.marginTop = '10px';
                        div.appendChild(achHeader);

                        const ul = document.createElement('ul');
                        ul.style.marginTop = '5px';
                        ul.style.paddingLeft = '20px';
                        job.achievements.forEach(ach => {
                            const li = document.createElement('li');
                            li.textContent = ach;
                            ul.appendChild(li);
                        });
                        div.appendChild(ul);
                    }
                    content.appendChild(div);
                });
            }
        } else if (section === 'contact') {
            const div = document.createElement('div');
            if (portfolioData.contact) {
                div.innerHTML = `
                 <p style="margin:10px 0;"><strong>Email:</strong> <a href="mailto:${portfolioData.contact.email}">${portfolioData.contact.email}</a></p>
                 <p style="margin:10px 0;"><strong>Phone:</strong> ${portfolioData.contact.phone}</p>
                 <p style="margin:10px 0;"><strong>GitHub:</strong> <a href="${portfolioData.contact.github}" target="_blank">Profile</a></p>
                 <p style="margin:10px 0;"><strong>LinkedIn:</strong> <a href="${portfolioData.contact.linkedin}" target="_blank">Profile</a></p>
             `;
            }
            content.appendChild(div);
        }
    }
});
