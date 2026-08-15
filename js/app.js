/**
 * SuperFilmes - App Principal
 */

/**
 * Funcao de debounce para otimizar buscas.
 */
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Escapa HTML para prevenir XSS.
 */
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}

const App = {

    init() {
        this.setupNavbar();
        this.setupSearch();
        Modal.init();
        Player.init();
        CategoryModal.init();
        this.render();
    },

    render() {
        const contentEl = document.getElementById('content');

        if (FEATURED) {
            UI.renderHero(FEATURED);
        }

        // Adicionar categoria "Minha Lista" se houver itens
        const categoriesToRender = [...CATEGORIES];
        if (MY_LIST.length > 0) {
            categoriesToRender.unshift({
                id: 'mylist',
                title: 'Minha Lista',
                movies: MY_LIST
            });
        }

        UI.renderRows(contentEl, categoriesToRender);
    },

    setupNavbar() {
        const navbar = document.getElementById('navbar');
        let ticking = false;

        window.addEventListener('scroll', () => {
            if (!ticking) {
                requestAnimationFrame(() => {
                    navbar.classList.toggle('scrolled', window.scrollY > 30);
                    ticking = false;
                });
                ticking = true;
            }
        }, { passive: true });
    },

    setupSearch() {
        const toggleBtn = document.getElementById('search-toggle');
        const searchBox = document.getElementById('search-box');
        const searchInput = document.getElementById('search-input');

        toggleBtn.addEventListener('click', () => {
            searchBox.classList.toggle('open');
            if (searchBox.classList.contains('open')) {
                searchInput.focus();
            }
        });

        searchInput.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                searchBox.classList.remove('open');
                searchInput.value = '';
                this.hideSearchResults();
            }
        });

        document.addEventListener('click', (e) => {
            if (!searchBox.contains(e.target) && !toggleBtn.contains(e.target) && !e.target.closest('.search-results')) {
                searchBox.classList.remove('open');
                this.hideSearchResults();
            }
        });

        // Busca com debounce para melhor performance
        const debouncedSearch = debounce((query) => {
            this.showSearchResults(query);
        }, 300);

        searchInput.addEventListener('input', (e) => {
            const query = e.target.value.trim().toLowerCase();
            if (query.length < 2) {
                this.hideSearchResults();
                return;
            }
            debouncedSearch(query);
        });
    },

    showSearchResults(query) {
        this.hideSearchResults();

        const results = [];
        const seen = new Set();
        CATEGORIES.forEach(cat => {
            cat.movies.forEach(movie => {
                if (seen.has(movie.id)) return;
                const matchTitle = movie.title.toLowerCase().includes(query);
                const matchGenre = movie.genre && movie.genre.some(g => g.toLowerCase().includes(query));
                const matchYear = String(movie.year).includes(query);
                if (matchTitle || matchGenre || matchYear) {
                    results.push(movie);
                    seen.add(movie.id);
                }
            });
        });

        if (results.length === 0) return;

        const container = document.createElement('div');
        container.className = 'search-results';
        container.id = 'search-results';

        results.slice(0, 8).forEach(movie => {
            const item = document.createElement('div');
            item.className = 'search-result-item';
            item.innerHTML = `
                ${movie.posterUrl ? `<img src="${movie.posterUrl}" alt="">` : '<div class="search-result-placeholder"></div>'}
                <div class="search-result-info">
                    <span class="search-result-title">${movie.title}</span>
                    <span class="search-result-meta">${movie.year} &bull; ${movie.type === 'series' ? 'Serie' : 'Filme'}</span>
                </div>
            `;
            item.addEventListener('click', () => {
                this.hideSearchResults();
                document.getElementById('search-input').value = '';
                Modal.open(movie);
            });
            container.appendChild(item);
        });

        document.body.appendChild(container);
    },

    hideSearchResults() {
        const existing = document.getElementById('search-results');
        if (existing) existing.remove();
    }
};

document.addEventListener('DOMContentLoaded', () => {
    App.init();
});
