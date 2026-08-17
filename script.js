// ============================================
// DONNÉES - EXCHANGES & WALLETS
// ============================================

const exchangesData = [
    {
        name: "fasochange",
        logo: "fsc.png",
        region: "Burkina Faso, Bénin, Mali, Niger, Côte d'Ivoire, Sénégal, Togo",
        desc: "Achetez et vendez des USDT, BNB, ETH, BTC, etc... via mobile money. Frais compétitifs, interface ultra simple.",
        affiliateLink: "https://fasochange.net/r/FCHZ3ASU",
        official: "https://fasochange.net/r/FCHZ3ASU",
        cryptos: "USDT, BNB, ETH, BTC, SOL, POL, TRX, LTC, GRAM",
        payments: "Orange Money, Moov, MTN, Wave, ...",
        minDeposit: "500 FCFA",
        social: "https://facebook.com/fasochange",
        socialIcon: "fab fa-facebook"
    },
    {
        name: "Barka change",
        logo: "brk.png",
        region: "Burkina Faso, Côte d'Ivoire, Mali, Sénégal, Bénin, Togo, Cameroun, Gabon, RDC, Kenya, Ouganda, Zambie, Sierra Leone",
        desc: "Achetez et vendez des USDT, BNB, ETH, BTC, etc... via mobile money. Frais compétitifs, interface simple.",
        affiliateLink: "https://barkachange.com/fr/sign-up?referrer=BK105898",
        official: "https://barkachange.com/fr/sign-up?referrer=BK105898",
        cryptos: "USDT, BNB, ETH, BTC, USDC, DAI, TRX, LTC, SOL, XRP, DASH, BCH, DOGE, SHIBA INU, ...",
        payments: "Orange Money, MTN, Moov, wave, Mixx, Airtel, zamtel, M-pesa, ... ",
        minDeposit: "+6150 FCFA",
        social: "https://facebook.com/barkaofficiel226",
        socialIcon: "fab fa-facebook"
    },
    {
        name: "iZichange",
        logo: "izi.png",
        region: "Bénin, Burkina Faso, Côte d'Ivoire, Guinée-Bissau, Mali, Ghana, Niger, Sénégal, Togo, Cameroun, RCA, Tchad, Congo, Gabon, Guinée équatoriale, Nigéria, Kenya, RDC...",
        desc: "Achetez et vendez des USDT, BNB, ETH, BTC, etc... via mobile money. Frais compétitifs, interface simple.",
        affiliateLink: "https://home.izichange.com/sign-up?ref=f07d0bc1-982a-11f0-aaad-06c2f6bc7eb9",
        official: "https://home.izichange.com/sign-up?ref=f07d0bc1-982a-11f0-aaad-06c2f6bc7eb9",
        cryptos: "USDT, BNB, ETH, BTC",
        payments: "Orange Money, Moov, MTN, Wave, Airtel, T-Money, Celtics, Vodafone, Safaricom, Palm pay, +10 Autres",
        minDeposit: "+6000 FCFA",
        social: "https://www.facebook.com/share/19BznffJXy/",
        socialIcon: "fab fa-facebook" 
    }
];

const wallets = [
    {
        name: "Solana",
        address: "CoM2ZnLd79GL3M9CdCV8xmRi9Yv9DkbUBtt6FttN7MkW",
        logo: "sol.png"
    },
    {
        name: "USDT (BEP20)",
        address: "0x888611b4d0fc0d2e57f8d8fc087b34b540544bf3",
        logo: "usdt.png"
    }
];

// ============================================
// CONSTANTES
// ============================================
const TELEGRAM_SUPPORT = "Qozack7"; // à modifier
const TELEGRAM_COMMERCIAL = "Qozack7"; // à modifier

// ============================================
// FONCTIONS UTILITAIRES
// ============================================

function shuffleArray(arr) {
    const shuffled = [...arr];
    for (let i = shuffled.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
    }
    return shuffled;
}

// ============================================
// FONCTIONS D'AFFICHAGE
// ============================================

function renderExchanges() {
    const container = document.getElementById('exchangeList');
    if (!container) return;

    const shuffledExchanges = shuffleArray(exchangesData);
    container.innerHTML = '';

    shuffledExchanges.forEach(ex => {
        const card = document.createElement('div');
        card.className = 'exchange-card';

        const logoHtml = ex.logo && (ex.logo.startsWith('http') || ex.logo.includes('.png') || ex.logo.includes('.jpg'))
            ? `<img src="${ex.logo}" alt="${ex.name}" style="width:100%;height:100%;object-fit:contain;">`
            : `<span style="font-size:1.8rem;">🏛️</span>`;

        let cryptoBadges = '';
        if (ex.cryptos) {
            ex.cryptos.split(',').forEach(c => {
                cryptoBadges += `<span class="badge-crypto">${c.trim()}</span> `;
            });
        }

        let paymentBadges = '';
        if (ex.payments) {
            ex.payments.split(',').forEach(p => {
                paymentBadges += `<span class="badge-payment">${p.trim()}</span> `;
            });
        }

        let minDepositHtml = '';
        if (ex.minDeposit) {
            minDepositHtml = `<div class="min-deposit"><i class="fas fa-coins"></i> Achat min USDT/USDC : ${ex.minDeposit}</div>`;
        }

        // Utilisation de socialIcon ou détection automatique
        let socialLinkHtml = '';
        if (ex.social) {
            let icon = ex.socialIcon || 'fa-globe';
            
            if (!ex.socialIcon) {
                if (ex.social.includes('t.me') || ex.social.includes('telegram')) icon = 'fab fa-telegram';
                else if (ex.social.includes('twitter')) icon = 'fab fa-twitter';
                else if (ex.social.includes('facebook')) icon = 'fab fa-facebook';
                else if (ex.social.includes('instagram')) icon = 'fab fa-instagram';
                else if (ex.social.includes('youtube')) icon = 'fab fa-youtube';
                else if (ex.social.includes('linkedin')) icon = 'fab fa-linkedin';
                else if (ex.social.includes('whatsapp')) icon = 'fab fa-whatsapp';
            }

            socialLinkHtml = `<a href="${ex.social}" target="_blank" rel="noopener noreferrer" class="social-link"><i class="${icon}"></i> Réseau</a>`;
        }

        card.innerHTML = `
            <div class="exchange-header">
                <div class="exchange-icon">${logoHtml}</div>
                <div class="exchange-name">${ex.name}</div>
            </div>
            <div class="exchange-desc">${ex.desc}</div>
            <span class="exchange-region"><i class="fas fa-map-marker-alt"></i> ${ex.region}</span>
            <div style="margin:0.5rem 0;">${cryptoBadges}</div>
            <div style="margin:0.5rem 0;">${paymentBadges}</div>
            ${minDepositHtml}
            <div class="exchange-links">
                <a href="${ex.affiliateLink || ex.official}" target="_blank" rel="noopener noreferrer" class="exchange-link">
                    <i class="fas fa-handshake"></i> Accéder
                </a>
                ${ex.official && ex.official !== ex.affiliateLink ? `<a href="${ex.official}" target="_blank" rel="noopener noreferrer" style="font-size:0.8rem;color:#64748b;">Site officiel</a>` : ''}
                ${socialLinkHtml}
            </div>
        `;
        container.appendChild(card);
    });
}

function renderDonate() {
    const donateGrid = document.getElementById('donateContainer');
    if (!donateGrid) return;

    donateGrid.innerHTML = '';

    wallets.forEach(w => {
        const card = document.createElement('div');
        card.className = 'donate-card';
        card.innerHTML = `
            <div style="display:flex;justify-content:center;margin-bottom:1rem;">
                <img src="${w.logo}" alt="${w.name}" style="width:50px;height:50px;object-fit:contain;">
            </div>
            <h3>${w.name}</h3>
            <div class="crypto-address">${w.address}</div>
            <button class="copy-btn" data-address="${w.address}"><i class="far fa-copy"></i> Copier adresse</button>
        `;
        donateGrid.appendChild(card);
    });

    document.querySelectorAll('.copy-btn').forEach(btn => {
        btn.addEventListener('click', async () => {
            const addr = btn.dataset.address;
            try {
                await navigator.clipboard.writeText(addr);
                const original = btn.innerHTML;
                btn.innerHTML = '<i class="fas fa-check"></i> Copié !';
                setTimeout(() => { btn.innerHTML = original; }, 2000);
            } catch {
                alert('Copie manuelle possible : sélectionnez l\'adresse ci-dessus.');
            }
        });
    });
}

// ============================================
// FORMULAIRES (ENVOI TELEGRAM)
// ============================================

function initExchangeForm() {
    const form = document.getElementById('exchangeForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('exName').value.trim();
        const website = document.getElementById('exWebsite').value.trim();
        const region = document.getElementById('exRegion').value.trim();
        const cryptos = document.getElementById('exCryptos').value.trim();
        const payments = document.getElementById('exPayments').value.trim();
        const minDeposit = document.getElementById('exMinDeposit').value.trim();
        const social = document.getElementById('exSocial').value.trim();
        const desc = document.getElementById('exDesc').value.trim();
        const userPhone = document.getElementById('userPhone').value.trim();

        if (!name || !website || !region || !cryptos || !payments || !desc || !userPhone) {
            alert('❌ Veuillez remplir tous les champs obligatoires (*)');
            return;
        }

        if (!website.match(/^https?:\/\/.+\..+/)) {
            alert('❌ Lien du site invalide. Exemple : https://exchange.com');
            return;
        }

        if (social && !social.match(/^https?:\/\/.+/)) {
            alert('❌ Lien social invalide. Laissez vide si non applicable.');
            return;
        }

        if (!userPhone.match(/^[\+]?[0-9\s\-\(\)]{8,20}$/)) {
            alert('❌ Numéro de téléphone invalide. Incluez l\'indicatif pays, ex: +221771234567');
            return;
        }

        let message = `📌 NOUVELLE DEMANDE D'AJOUT EXCHANGE - CRYPTO AFRIQUE%0A`;
        message += `%0A━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A%0A`;
        message += `🏷️ Nom : ${encodeURIComponent(name)}%0A`;
        message += `🔗 Site : ${encodeURIComponent(website)}%0A`;
        message += `🌍 Région : ${encodeURIComponent(region)}%0A`;
        message += `💰 Cryptos : ${encodeURIComponent(cryptos)}%0A`;
        message += `💳 Paiements : ${encodeURIComponent(payments)}%0A`;
        message += `📉 Achat min : ${encodeURIComponent(minDeposit || 'Non spécifié')}%0A`;
        if (social) message += `🔗 Social : ${encodeURIComponent(social)}%0A`;
        message += `%0A📝 Description :%0A${encodeURIComponent(desc)}%0A`;
        message += `%0A━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A`;
        message += `📞 Contact : ${encodeURIComponent(userPhone)}%0A`;

        window.open(`https://t.me/${TELEGRAM_SUPPORT}?text=${message}`, '_blank');
        form.reset();
        alert('✅ Demande envoyée ! Notre équipe vous répondra sur Telegram sous 24h.');
    });
}

function initContactForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const objet = document.getElementById('contactObjet').value.trim();
        const message = document.getElementById('contactMessage').value.trim();

        if (!objet || !message) {
            alert('❌ Veuillez remplir tous les champs obligatoires');
            return;
        }

        let tgMessage = `❖ NOUVELLE DEMANDE - CRYPTO AFRIQUE%0A`;
        tgMessage += `%0A━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A%0A`;
        tgMessage += `📂 OBJET%0A${encodeURIComponent(objet)}%0A%0A`;
        tgMessage += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A%0A`;
        tgMessage += `💬 MESSAGE%0A${encodeURIComponent(message)}%0A%0A`;
        tgMessage += `━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━%0A%0A`;
        tgMessage += `📅 ${encodeURIComponent(new Date().toLocaleString('fr-FR'))}`;

        window.open(`https://t.me/${TELEGRAM_COMMERCIAL}?text=${tgMessage}`, '_blank');
        form.reset();
        alert('✅ Demande envoyée ! Notre équipe vous contactera sur Telegram sous 24h.');
    });
}

// ============================================
// UI / UX
// ============================================

function initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const navLinks = document.getElementById('navLinks');
    if (!hamburger || !navLinks) return;

    const toggleMenu = () => {
        hamburger.classList.toggle('active');
        navLinks.classList.toggle('active');
        document.body.style.overflow = navLinks.classList.contains('active') ? 'hidden' : '';
    };

    const closeMenu = () => {
        hamburger.classList.remove('active');
        navLinks.classList.remove('active');
        document.body.style.overflow = '';
    };

    hamburger.addEventListener('click', toggleMenu);

    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', (e) => {
        if (!hamburger.contains(e.target) && !navLinks.contains(e.target)) {
            closeMenu();
        }
    });
}

function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === "#" || targetId === "") return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });
}

function initScrollSpy() {
    const navLinks = document.querySelectorAll('.nav-links li a');
    const sections = document.querySelectorAll('section');

    const updateActiveLink = () => {
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.pageYOffset >= top) {
                current = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            const href = link.getAttribute('href');
            link.style.color = '#1e293b';
            link.style.fontWeight = '500';
            if (href === `#${current}` && current) {
                link.style.color = '#f7931a';
                link.style.fontWeight = '700';
            }
        });
    };

    window.addEventListener('scroll', updateActiveLink);
    updateActiveLink();
}

// ============================================
// INITIALISATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    renderExchanges();
    renderDonate();
    initExchangeForm();
    initContactForm();
    initMobileMenu();
    initSmoothScroll();
    initScrollSpy();
    console.log('✅ Crypto Afrique chargé - Version avec icônes sociales personnalisables');
});