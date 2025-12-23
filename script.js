/**
 * Bossé Viola LeBlanc - CONFIG Object
 * All editable content for the website is stored here.
 */

const CONFIG = {
    business: {
        name: "Bossé Viola LeBlanc",
        legalName: "Bossé Viola LeBlanc Injury Lawyers",
        phone: "506-383-5800",
        tollFree: "1-866-383-5806",
        email: "info@bosseviolaleblanc.com",
        address: "890 Main Street, Office 300, Moncton, NB, Canada, E1C 1G4",
        googleMapsLink: "https://www.google.com/maps/dir//Boss%C3%A9+Viola+LeBlanc,+890+Main+St+Office+300,+Moncton,+NB+E1C+1G4/@46.0886131,-64.8587186,12z/data=!4m8!4m7!1m0!1m5!1m1!1s0x4ca0b93c83518e8d:0xe2c1c5098849dfc6!2m2!1d-64.776317!2d46.0886423?entry=ttu",
        facebook: "https://www.facebook.com/bosseviolaleblanc/",
        reviewsLink: "https://www.google.com/search?q=Boss%C3%A9+Viola+LeBlanc#lrd=0x4ca0b93c83518e8d:0xe2c1c5098849dfc6,1",
        hours: "Mon-Fri: 8:30 AM - 5:00 PM (Summer Fridays: until 2:00 PM)",
        bilingual: true
    },
    hero: {
        headline: "Personal injury lawyers in New Brunswick.",
        subhead: "If you’ve been injured, we help you understand your options and move forward with a clear, supportive process.",
        primaryCTA: "Request a Free Consultation",
        primaryCTATarget: "#contact",
        backgroundImage: "assets/office_hero.jpg" // Placeholder for hero image
    },
    reviews: [
        {
            quote: "Exceptional service and professional advocacy. They made the process clear and manageable during a difficult time.",
            name: "S.V.",
            source: "Google",
            link: "https://www.google.com/search?q=Boss%C3%A9+Viola+LeBlanc#lrd=0x4ca0b93c83518e8d:0xe2c1c5098849dfc6,1"
        },
        {
            quote: "Highly recommend Bossé Viola LeBlanc. Their team is responsive, knowledgeable, and truly cares about their clients.",
            name: "R.R.",
            source: "Facebook",
            link: "https://www.facebook.com/bosseviolaleblanc/reviews"
        },
        {
            quote: "REPLACE WITH REAL REVIEW - The firm provided expert guidance and achieved a just result for my case.",
            name: "Client",
            source: "Google",
            link: "https://www.google.com/search?q=Boss%C3%A9+Viola+LeBlanc#lrd=0x4ca0b93c83518e8d:0xe2c1c5098849dfc6,1"
        }
    ],
    whyChooseUs: [
        "Clear next steps and timelines",
        "Responsive and empathetic communication",
        "Serious, professional advocacy",
        "Bilingual service (English & Français)",
        "No Settlement, No Fees (Contingency basis)",
        "Client-first approach since 1998"
    ],
    practiceAreas: [
        {
            id: "automobile-accidents",
            title: "Automobile Accidents",
            shortDesc: "Comprehensive legal support for victims of car, truck, and motorcycle accidents.",
            fullDesc: "Our team is experienced in handling all types of motor vehicle accident claims, ensuring you receive the compensation you deserve for your injuries and losses.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A2 2 0 002 12v4c0 .6.4 1 1 1h2m14 0a2 2 0 100 4 2 2 0 000-4zm-12 0a2 2 0 100 4 2 2 0 000-4zM5 17h10" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "medical-negligence",
            title: "Medical Negligence",
            shortDesc: "Advocating for patients affected by medical errors or professional malpractice.",
            fullDesc: "Medical negligence cases are complex and require high levels of expertise. We represent individuals who have suffered due to errors by healthcare professionals.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M19 14c1.491 0 2 1 2 2 0 .6-.5 1.5-1.5 2L18 19l-9-9 1-1c.5-1 1.4-1.5 2-1.5 1 0 2 .5 2 2v2l6 6zM11 11l-8 8" stroke-linecap="round" stroke-linejoin="round"/><path d="M7 15l2 2m-2 2l2-2" stroke-linecap="round" stroke-linejoin="round"/><path d="M21 9a3 3 0 11-6 0 3 3 0 016 0z" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "catastrophic-injuries",
            title: "Catastrophic Injuries",
            shortDesc: "Specialized representation for life-changing injuries and long-term care needs.",
            fullDesc: "We provide dedicated support for those who have suffered catastrophic injuries, focusing on securing the resources needed for long-term rehabilitation and care.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M13 15h.01m-2.01 0h.01M9 15h.01M7 15h.01M13 13h.01m-2.01 0h.01M9 13h.01M7 13h.01M13 11h.01m-2.01 0h.01M9 11h.01M7 11h.01" stroke-linecap="round" stroke-linejoin="round"/><rect x="5" y="5" width="14" height="14" rx="2" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 9v2m0 4v.01" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "insurance-claims",
            title: "Insurance & Disability Claims",
            shortDesc: "Helping you navigate complex insurance policies and denied disability claims.",
            fullDesc: "Dealing with insurance companies can be daunting. We help clients challenge denied claims and ensure their rights are protected under their policies.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "slips-and-falls",
            title: "Slips & Falls",
            shortDesc: "Legal assistance for injuries sustained due to unsafe property conditions.",
            fullDesc: "If you've been injured on someone else's property due to negligence, we can help you hold the responsible parties accountable.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M17 18a2 2 0 100-4 2 2 0 000 4z" stroke-linecap="round" stroke-linejoin="round"/><path d="M13 16l-3-3-4 4m13-6V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2h6" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        },
        {
            id: "fatalities",
            title: "Fatalities",
            shortDesc: "Compassionate legal support for families dealing with wrongful death.",
            fullDesc: "We provide empathetic and professional legal representation for families who have lost loved ones due to the negligence of others.",
            icon: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M12 21s-8-4.5-8-11.8A8 8 0 0112 2a8 8 0 018 7.2c0 7.3-8 11.8-8 11.8z" stroke-linecap="round" stroke-linejoin="round"/><path d="M12 13a3 3 0 100-6 3 3 0 000 6z" stroke-linecap="round" stroke-linejoin="round"/></svg>`
        }
    ],
    howItWorks: [
        { step: 1, title: "Request Consultation", desc: "Contact us by phone, email, or our online form to schedule your initial meeting." },
        { step: 2, title: "Review Situation", desc: "We review your situation, documents, and medical reports to understand your case." },
        { step: 3, title: "Explain Options", desc: "We provide clear advice on your legal options and the best path forward." },
        { step: 4, title: "Proceed Informed", desc: "We handle the legal process and keep you informed every step of the way." }
    ],
    team: [
        {
            name: "Stéphane F. Viola",
            role: "Partner, Lawyer",
            bio: "Stéphane is a graduate of Mount Allison University and Université de Moncton. He is an experienced litigator with a pragmatic, business-oriented approach to conflict resolution. Perfectly bilingual and admitted to both the NB and QC Bars.",
            image: "assets/ba2cd3_b1c474deb5194e0386a279b8c2b51028~mv2.avif"
        },
        {
            name: "Jean-Pierre G. LeBlanc",
            role: "Partner, Lawyer",
            bio: "Jean-Pierre focuses his practice on civil litigation, specifically personal injury and insurance law. He is fluently bilingual and has been a founding partner with Bossé Viola LeBlanc since 2004.",
            image: "assets/ba2cd3_adda84409e6e4b61a7246000455c02ca~mv2.avif"
        },
        {
            name: "Marie-Pier Levesque",
            role: "Lawyer",
            bio: "Marie-Pier is a bilingual associate focused on personal injury, motor vehicle accidents, and medical malpractice. She is also a trained trauma-informed lawyer.",
            image: "assets/Marie Pierre Profile pic_JPG.avif"
        },
        {
            name: "Marc A. Bossé, K.C.",
            role: "Retired Counsel",
            bio: "Founding member with over 50 years of experience in general litigation and personal injury law. Named Queen’s Counsel in 1988.",
            image: "assets/601810145_18088515170003979_1135832906134298154_n.jpg"
        }
    ],
    faq: [
        { q: "How much does a consultation cost?", a: "We offer free initial consultations to help you understand your legal options without any upfront costs." },
        { q: "What are your legal fees?", a: "We typically work on a contingency fee basis ('No Settlement, No Fees'), meaning you only pay if we recover money for you." },
        { q: "How long will my case take?", a: "The duration of a personal injury case varies based on the complexity of the injuries and the legal issues involved. We strive to move cases forward efficiently." },
        { q: "What should I bring to my first meeting?", a: "Please bring any accident reports, medical records, insurance correspondence, and photos related to your claim." },
        { q: "Will I have to go to court?", a: "While many cases are settled out of court through negotiation or mediation, we are prepared to take your case to trial if necessary to achieve a just result." },
        { q: "Do you provide services in French?", a: "Yes, we are a fully bilingual firm and provide all our services in both English and French." }
    ],
    disclaimers: {
        contactForm: "Information only. Contacting us does not create a solicitor-client relationship. Do not send confidential information until we confirm representation.",
        footer: "© 2025 Bossé Viola LeBlanc. All rights reserved. Professional legal services for New Brunswick."
    }
};

/**
 * Initialization and Rendering Helpers
 */
document.addEventListener('DOMContentLoaded', () => {
    injectNAP();
    renderHero();
    renderReviews();
    renderWhyChooseUs();
    renderPracticeAreas();
    renderTeam();
    renderFAQ();
    renderJSONLD();
});

function injectNAP() {
    const business = CONFIG.business;
    // Inject phone and email into header/footer elements
    document.querySelectorAll('.inject-phone').forEach(el => el.textContent = business.phone);
    document.querySelectorAll('.inject-phone-link').forEach(el => el.href = `tel:${business.phone}`);
    document.querySelectorAll('.inject-email').forEach(el => el.textContent = business.email);
    document.querySelectorAll('.inject-email-link').forEach(el => el.href = `mailto:${business.email}`);
    document.querySelectorAll('.inject-address').forEach(el => el.textContent = business.address);
    document.querySelectorAll('.inject-maps-link').forEach(el => el.href = business.googleMapsLink);
}

function renderHero() {
    const hero = CONFIG.hero;
    const heroSection = document.getElementById('hero');
    if (heroSection) {
        heroSection.querySelector('.hero-content h1').textContent = hero.headline;
        heroSection.querySelector('.hero-content p').textContent = hero.subhead;
        const cta = heroSection.querySelector('.hero-content .cta-button');
        cta.textContent = hero.primaryCTA;
        cta.href = hero.primaryCTATarget;
    }
}

function renderReviews() {
    const reviewsGrid = document.getElementById('reviews-grid');
    if (reviewsGrid) {
        reviewsGrid.innerHTML = CONFIG.reviews.map(review => `
            <div class="review-card">
                <p class="quote">"${review.quote}"</p>
                <div class="review-meta">
                    <span class="name">- ${review.name}</span>
                    <span class="source">${review.source}</span>
                </div>
            </div>
        `).join('') + `
            <div class="reviews-more">
                <a href="${CONFIG.business.reviewsLink}" target="_blank" class="btn-secondary">Read more reviews</a>
            </div>
        `;
    }
}

function renderWhyChooseUs() {
    const list = document.getElementById('why-choose-list');
    if (list) {
        list.innerHTML = CONFIG.whyChooseUs.map(bullet => `
            <li>
                <span class="check-icon">✓</span>
                <span>${bullet}</span>
            </li>
        `).join('');
    }
}

function renderPracticeAreas() {
    const grid = document.getElementById('practice-areas-grid');
    if (grid) {
        grid.innerHTML = CONFIG.practiceAreas.map(area => `
            <div class="practice-card">
                <div class="icon">${area.icon}</div>
                <h3>${area.title}</h3>
                <p>${area.shortDesc}</p>
                <a href="practice-areas.html#${area.id}" class="card-link">Learn More</a>
            </div>
        `).join('');
    }
}

function renderTeam() {
    const grid = document.getElementById('team-grid');
    if (grid) {
        grid.innerHTML = CONFIG.team.map(member => `
            <div class="team-card">
                <img src="${member.image}" alt="${member.name}" loading="lazy">
                <h3>${member.name}</h3>
                <p class="role">${member.role}</p>
                <p class="bio-snippet">${member.bio}</p>
            </div>
        `).join('');
    }
}

function renderFAQ() {
    const list = document.getElementById('faq-list');
    if (list) {
        list.innerHTML = CONFIG.faq.map((item, index) => `
            <div class="faq-item">
                <button class="faq-question" onclick="toggleFAQ(${index})">
                    ${item.q}
                    <span class="toggle-icon">+</span>
                </button>
                <div class="faq-answer" id="faq-a-${index}">
                    <p>${item.a}</p>
                </div>
            </div>
        `).join('');
    }
}

function toggleFAQ(index) {
    const answer = document.getElementById(`faq-a-${index}`);
    const button = answer.previousElementSibling;
    const isVisible = answer.classList.contains('active');

    // Close all other FAQs
    document.querySelectorAll('.faq-answer').forEach(el => el.classList.remove('active'));
    document.querySelectorAll('.toggle-icon').forEach(el => el.textContent = '+');

    if (!isVisible) {
        answer.classList.add('active');
        button.querySelector('.toggle-icon').textContent = '-';
    }
}

function renderJSONLD() {
    const business = CONFIG.business;
    const schema = {
        "@context": "https://schema.org",
        "@type": "LegalService",
        "name": business.legalName,
        "address": {
            "@type": "PostalAddress",
            "streetAddress": "890 Main Street, Office 300",
            "addressLocality": "Moncton",
            "addressRegion": "NB",
            "postalCode": "E1C 1G4",
            "addressCountry": "CA"
        },
        "telephone": business.phone,
        "email": business.email,
        "url": CONFIG.business.url,
        "sameAs": [
            business.facebook
        ],
        "areaServed": "New Brunswick",
        "priceRange": "$$"
    };
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.text = JSON.stringify(schema);
    document.head.appendChild(script);
}

/**
 * Mobile Menu Toggle Logic
 */
function initMobileMenu() {
    const menuToggle = document.getElementById('menuToggle');
    const mobileNav = document.getElementById('mobileNav');
    const closeMenu = document.getElementById('closeMenu');
    const body = document.body;

    if (!mobileNav) return;

    if (menuToggle) {
        menuToggle.addEventListener('click', () => {
            menuToggle.classList.toggle('active');
            mobileNav.classList.toggle('active');
            body.classList.toggle('menu-open');
        });
    }

    if (closeMenu) {
        closeMenu.addEventListener('click', () => {
            if (menuToggle) menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            body.classList.remove('menu-open');
        });
    }

    // Close menu when clicking a link
    const mobileLinks = mobileNav.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (menuToggle) menuToggle.classList.remove('active');
            mobileNav.classList.remove('active');
            body.classList.remove('menu-open');
        });
    });
}

// Call init on DOM Loaded
document.addEventListener('DOMContentLoaded', () => {
    initMobileMenu();
    // Re-initialize if content is dynamic (though here it's static in headers)
    if (typeof renderHero === 'function') {
        renderHero();
    }
    if (typeof renderReviews === 'function') {
        renderReviews();
    }
    // ... logic for other dynamic sections ...
});

// Remove initialization if it's already there to avoid duplicates
// Looking at existing script.js structure...
