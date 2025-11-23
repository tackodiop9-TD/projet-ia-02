
// Basculer entre thème clair et sombre
const themeToggle = document.getElementById('themeToggle');
themeToggle.addEventListener('click', () => {
    document.body.classList.toggle('dark-theme');
    themeToggle.textContent = document.body.classList.contains('dark-theme') ? '☀️' : '🌙';
});

// Animation d'apparition en fondu
document.addEventListener('DOMContentLoaded', () => {
    const productCards = document.querySelectorAll('.product-card');
    
    // Fonction pour vérifier si un élément est dans le viewport
    function isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    }
    
    // Fonction pour gérer l'apparition des cartes
    function checkCards() {
        productCards.forEach(card => {
            if (isInViewport(card)) {
                card.classList.add('visible');
            }
        });
    }
    
    // Vérifier au chargement et au scroll
    checkCards();
    window.addEventListener('scroll', checkCards);
});

// Gestion du dropdown Rayon
const rayonBtn = document.getElementById('rayonBtn');
const dropdownMenu = document.getElementById('dropdownMenu');

if (rayonBtn && dropdownMenu) {
    rayonBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        dropdownMenu.classList.toggle('show');
        rayonBtn.classList.toggle('active');
    });

    // Fermer le dropdown en cliquant à l'extérieur
    document.addEventListener('click', (e) => {
        if (!rayonBtn.contains(e.target) && !dropdownMenu.contains(e.target)) {
            dropdownMenu.classList.remove('show');
            rayonBtn.classList.remove('active');
        }
    });

    // Gestion des clics sur les items du dropdown
    const dropdownItems = document.querySelectorAll('.dropdown-item');
    dropdownItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            const selectedText = item.textContent;
            // Vous pouvez ajouter ici la logique de filtrage des produits
            console.log('Rayon sélectionné:', selectedText);
            dropdownMenu.classList.remove('show');
            rayonBtn.classList.remove('active');
        });
    });
}

// Gestion de la barre de recherche
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');

if (searchBtn) {
    searchBtn.addEventListener('click', () => {
        performSearch();
    });
}

if (searchInput) {
    searchInput.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            performSearch();
        }
    });
}

function performSearch() {
    const searchTerm = searchInput.value.trim().toLowerCase();
    if (searchTerm) {
        // Vous pouvez ajouter ici la logique de recherche
        console.log('Recherche:', searchTerm);
        // Exemple: filtrer les produits par nom
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            const productTitle = card.querySelector('.product-title')?.textContent.toLowerCase() || '';
            const productDescription = card.querySelector('.product-description')?.textContent.toLowerCase() || '';
            if (productTitle.includes(searchTerm) || productDescription.includes(searchTerm)) {
                card.style.display = 'flex';
            } else {
                card.style.display = 'none';
            }
        });
    } else {
        // Afficher tous les produits si la recherche est vide
        const productCards = document.querySelectorAll('.product-card');
        productCards.forEach(card => {
            card.style.display = 'flex';
        });
    }
}