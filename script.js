// script.js

// Certificates Data Array
const certificates = [

  "Belajar Back-End Pemula dengan JavaScript 2026.pdf",
  "Belajar Dasar Data Science 2026.pdf",
  "Belajar Membuat Aplikasi Web dengan React 2026.pdf",
  "Belajar Membuat Front-End Web untuk Pemula 2026.pdf",
  "Memulai Dasar Pemrograman untuk Menjadi Pengembang Software 2026.pdf",
  "Pengenalan ke Logika Pemrograman (Programming Logic 101) 2026.pdf",
];

// Project Data Array
const projects = [
    {
        title: "BooksHelp App",
        description: "A web-based application that helps users explore and manage books easily",
        image: "Bookshelp.png",
        link: "https://ciciejxx.github.io/bookshelp.app/"
    },
    {
        id: 2,
        title: "Notes App",
        description: "A simple web-based notes application to create, manage, and delete notes.",
        image: "Notes App.png",
        shortDesc: "A simple web-based notes application to create, manage, and delete notes.",
        link: "https://ciciejxx.github.io/notes/"
    },
    {
        id: 3,
        title: "Ayam Geprek Website",
        description: "Website sederhana untuk menu dan pemesanan ayam geprek.",
        image: "Ayam Geprek Website.png",
        shortDesc: "Website sederhana untuk menu dan pemesanan ayam geprek.",
        link: "https://ciciejxx.github.io/ayamgeprek/"
    },
    {
        title: "Personal Website",
        description: "A simple personal website",
        image: "personal.png",
        link: "https://ciciejxx.github.io/siti_123/"
    },
    {
        title: "Profile Website",
        description: "A personal profile website",
        image: "profileweb.png",
        link: "https://ciciejxx.github.io/profile/"
    }
];

document.addEventListener('DOMContentLoaded', () => {
    const portfolioGrid = document.getElementById('portfolio-grid');
    const mainContent = document.getElementById('main-content');
    const themeToggleBtn = document.getElementById('theme-toggle-btn');
    const themeIcon = document.getElementById('theme-icon');
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.querySelector('.nav-links');

    // Theme Toggle Logic
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'light') {
        document.body.classList.add('light-mode');
        themeIcon.classList.replace('fa-moon', 'fa-sun');
    }

    themeToggleBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-mode');
        if (document.body.classList.contains('light-mode')) {
            themeIcon.classList.replace('fa-moon', 'fa-sun');
            localStorage.setItem('theme', 'light');
        } else {
            themeIcon.classList.replace('fa-sun', 'fa-moon');
            localStorage.setItem('theme', 'dark');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        navLinks.classList.toggle('active');
        hamburger.querySelector('i').classList.toggle('fa-bars');
        hamburger.querySelector('i').classList.toggle('fa-times');
    });

    // Close mobile menu when a link is clicked
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('active');
            hamburger.querySelector('i').classList.add('fa-bars');
            hamburger.querySelector('i').classList.remove('fa-times');
        });
    });


    // Render Projects
    function renderProjects() {
        portfolioGrid.innerHTML = '';
        projects.forEach(project => {
            const card = document.createElement('div');
            card.className = 'portfolio-card';
            card.innerHTML = `
                <div class="portfolio-img-container">
                    <img src="${project.image}" alt="${project.title}" class="portfolio-img">
                </div>
                <div class="portfolio-info">
                    <h3>${project.title}</h3>
                    <p>${project.shortDesc}</p>
                    ${project.link ? `<span class="live-demo-badge"><i class="fas fa-external-link-alt"></i> Live Demo</span>` : ''}
                </div>
            `;

            // Add click event to open link in new tab
            card.addEventListener('click', () => {
                if (project.link) {
                    window.open(project.link, '_blank');
                }
            });

            portfolioGrid.appendChild(card);
        });
    }



    // Initial render
    renderProjects();

    // Certificates Logic
    const certTrack = document.getElementById('cert-track');
    const allCertsGrid = document.getElementById('all-certs-grid');
    const viewAllCertsBtn = document.getElementById('view-all-certs-btn');
    const pdfModal = document.getElementById('pdf-modal');
    const allCertsModal = document.getElementById('all-certs-modal');
    const closePdfModalBtn = document.getElementById('close-pdf-modal');
    const closeAllCertsModalBtn = document.getElementById('close-all-certs-modal');
    const pdfIframe = document.getElementById('pdf-iframe');

    function createCertCard(cert) {
        const title = cert.replace('.pdf', '');
        const card = document.createElement('div');
        card.className = 'portfolio-card cert-card-new';
        card.innerHTML = `
            <div class="cert-img-container">
                <iframe src="${cert}#toolbar=0&navpanes=0&scrollbar=0&view=FitH" class="cert-thumbnail-iframe" scrolling="no"></iframe>
                <div class="cert-thumbnail-overlay"></div>
            </div>
            <div class="portfolio-info cert-info-new">
                <h3>${title}</h3>
                <span class="live-demo-badge" style="margin-top: 10px;"><i class="fas fa-search"></i> Preview</span>
            </div>
        `;
        card.addEventListener('click', () => {
            pdfIframe.src = cert;
            pdfModal.classList.remove('hidden');
        });
        return card;
    }

    function renderCertificates() {
        if (!certTrack || !allCertsGrid) return;
        
        // Hanya tampilkan sertifikat yang formatnya .pdf
        const validCerts = certificates.filter(cert => cert.toLowerCase().endsWith('.pdf'));
        
        // Filter for 5 certificates from 2026 for the slider
        const sliderCerts = validCerts.filter(cert => cert.includes('2026')).slice(0, 5);
        
        // Render for Slider (duplicate for infinite loop)
        const slide1 = document.createElement('div');
        slide1.className = 'cert-slide';
        const slide2 = document.createElement('div');
        slide2.className = 'cert-slide';

        sliderCerts.forEach(cert => {
            slide1.appendChild(createCertCard(cert));
            slide2.appendChild(createCertCard(cert));
        });

        certTrack.innerHTML = '';
        certTrack.appendChild(slide1);
        certTrack.appendChild(slide2);

        // Render for Grid
        allCertsGrid.innerHTML = '';
        validCerts.forEach(cert => {
            allCertsGrid.appendChild(createCertCard(cert));
        });
    }

    renderCertificates();

    // Modal Event Listeners
    if (viewAllCertsBtn) {
        viewAllCertsBtn.addEventListener('click', () => {
            allCertsModal.classList.remove('hidden');
        });
    }

    if (closePdfModalBtn) {
        closePdfModalBtn.addEventListener('click', () => {
            pdfModal.classList.add('hidden');
            setTimeout(() => { pdfIframe.src = ''; }, 300); // clear after animation
        });
    }

    if (closeAllCertsModalBtn) {
        closeAllCertsModalBtn.addEventListener('click', () => {
            allCertsModal.classList.add('hidden');
        });
    }

    // Close on outside click
    window.addEventListener('click', (e) => {
        if (e.target === pdfModal) {
            pdfModal.classList.add('hidden');
            setTimeout(() => { pdfIframe.src = ''; }, 300);
        }
        if (e.target === allCertsModal) {
            allCertsModal.classList.add('hidden');
        }
    });
});
