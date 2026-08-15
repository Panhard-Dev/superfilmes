/**
 * SuperFilmes - Camada de UI
 */

const UI = {

    renderRows(container, categories) {
        container.innerHTML = '';
        categories.forEach(category => {
            if (!category.movies || category.movies.length === 0) return;
            const row = this.createRow(category);
            container.appendChild(row);
        });
        this.observeRows();
    },

    observeRows() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1 });

        document.querySelectorAll('.content-row').forEach(row => {
            observer.observe(row);
        });
    },

    createRow(category) {
        const row = document.createElement('section');
        row.className = 'content-row';
        row.dataset.categoryId = category.id;

        const header = document.createElement('div');
        header.className = 'row-header';
        
        const title = document.createElement('h2');
        title.className = 'row-title';
        title.textContent = category.title;
        
        const seeAll = document.createElement('a');
        seeAll.href = '#';
        seeAll.className = 'row-see-all';
        seeAll.textContent = 'Ver tudo';
        seeAll.addEventListener('click', (e) => {
            e.preventDefault();
            CategoryModal.open(category);
        });
        
        header.appendChild(title);
        header.appendChild(seeAll);
        row.appendChild(header);

        const slider = document.createElement('div');
        slider.className = 'row-slider';
        category.movies.forEach(movie => {
            slider.appendChild(this.createMovieCard(movie));
        });
        row.appendChild(slider);
        return row;
    },

    createMovieCard(movie) {
        const card = document.createElement('div');
        card.className = 'movie-card';
        card.dataset.movieId = movie.id;

        const poster = document.createElement('div');
        poster.className = 'movie-card-poster';

        const createPlaceholder = () => {
            const placeholder = document.createElement('div');
            placeholder.className = 'poster-placeholder';
            placeholder.innerHTML = `
                <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="2" y="2" width="20" height="20" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="M21 15l-5-5L5 21"/>
                </svg>
                <span class="placeholder-title">${movie.title}</span>
            `;
            return placeholder;
        };

        if (movie.posterUrl) {
            const img = document.createElement('img');
            img.src = movie.posterUrl;
            img.alt = movie.title;
            img.loading = 'lazy';
            img.onerror = function() {
                this.remove();
                poster.appendChild(createPlaceholder());
            };
            poster.appendChild(img);
        } else {
            poster.appendChild(createPlaceholder());
        }

        if (movie.type === 'series') {
            const badge = document.createElement('span');
            badge.className = 'card-type-badge';
            badge.textContent = 'SERIE';
            poster.appendChild(badge);
        }

        const info = document.createElement('div');
        info.className = 'movie-card-info';
        
        const titleEl = document.createElement('div');
        titleEl.className = 'movie-card-title';
        titleEl.textContent = movie.title;
        
        const metaEl = document.createElement('div');
        metaEl.className = 'movie-card-meta';
        metaEl.textContent = `${movie.year} • ${movie.rating}`;
        
        info.appendChild(titleEl);
        info.appendChild(metaEl);

        card.appendChild(poster);
        card.appendChild(info);
        card.addEventListener('click', () => Modal.open(movie));
        return card;
    },

    renderHero(featured) {
        const heroContent = document.querySelector('.hero-content');
        if (!heroContent || !featured) return;

        const backdrop = document.querySelector('.hero-backdrop');
        if (featured.backdropUrl) {
            backdrop.style.backgroundImage = `url(${featured.backdropUrl})`;
        }

        heroContent.querySelector('.hero-title').textContent = featured.title;
        heroContent.querySelector('.hero-description').textContent = featured.description;

        const meta = heroContent.querySelector('.hero-meta');
        meta.innerHTML = `
            <span class="meta-badge">${featured.rating}</span>
            <span>${featured.year}</span>
            <span>${featured.duration}</span>
            <span>${featured.genre.join(', ')}</span>
        `;

        const heroActions = heroContent.querySelector('.hero-actions');
        const watchBtn = heroActions.querySelector('.btn-primary');
        const infoBtn = heroActions.querySelector('.btn-secondary');

        watchBtn.onclick = () => Player.play(featured);
        infoBtn.onclick = () => Modal.open(featured);
    }
};


const Modal = {
    overlay: null,
    currentItem: null,

    init() {
        this.overlay = document.getElementById('modal-overlay');
        const closeBtn = document.getElementById('modal-close');

        closeBtn.addEventListener('click', () => this.close());
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape') {
                if (Player.isOpen()) Player.close();
                else this.close();
            }
        });
    },

    open(movie) {
        if (!movie) return;
        this.currentItem = movie;

        document.getElementById('modal-title').textContent = movie.title;
        document.getElementById('modal-description').textContent = movie.description || 'Sem descricao disponivel.';
        document.getElementById('modal-genre').textContent = movie.genre ? movie.genre.join(', ') : '--';
        document.getElementById('modal-director').textContent = movie.director || '--';
        document.getElementById('modal-cast').textContent = movie.cast ? movie.cast.join(', ') : '--';
        document.getElementById('modal-type').textContent = movie.type === 'series' ? 'Serie' : 'Filme';

        // Backdrop no hero do modal
        const heroBg = document.getElementById('modal-hero-bg');
        if (movie.backdropUrl) {
            heroBg.style.backgroundImage = `url(${movie.backdropUrl})`;
        } else {
            heroBg.style.backgroundImage = 'none';
        }

        const metaEl = document.getElementById('modal-meta');
        metaEl.innerHTML = '';
        
        const matchSpan = document.createElement('span');
        matchSpan.className = 'meta-match';
        matchSpan.textContent = '98% relevante';
        
        const ratingSpan = document.createElement('span');
        ratingSpan.className = 'meta-badge';
        ratingSpan.textContent = movie.rating || '--';
        
        const yearSpan = document.createElement('span');
        yearSpan.textContent = movie.year || '--';
        
        const durationSpan = document.createElement('span');
        durationSpan.textContent = movie.duration || '--';
        
        const hdSpan = document.createElement('span');
        hdSpan.className = 'meta-hd';
        hdSpan.textContent = 'HD';
        
        metaEl.appendChild(matchSpan);
        metaEl.appendChild(ratingSpan);
        metaEl.appendChild(yearSpan);
        metaEl.appendChild(durationSpan);
        metaEl.appendChild(hdSpan);

        const watchBtn = this.overlay.querySelector('.btn-primary');
        watchBtn.onclick = () => {
            this.close();
            Player.play(movie);
        };

        // Botao de adicionar/remover da Minha Lista
        const addBtn = this.overlay.querySelector('.btn-icon[title="Adicionar a lista"]');
        if (addBtn) {
            const inList = isInMyList(movie.id);
            addBtn.innerHTML = inList ? 
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>' :
                '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>';
            addBtn.title = inList ? 'Remover da lista' : 'Adicionar a lista';
            addBtn.onclick = () => {
                if (isInMyList(movie.id)) {
                    removeFromMyList(movie.id);
                    addBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M12 5v14M5 12h14"/></svg>';
                    addBtn.title = 'Adicionar a lista';
                } else {
                    addToMyList(movie);
                    addBtn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 6L9 17l-5-5"/></svg>';
                    addBtn.title = 'Remover da lista';
                }
                // Re-renderizar para atualizar a categoria Minha Lista
                App.render();
            };
        }

        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
        this.currentItem = null;
    }
};


const Player = {
    overlay: null,
    wrapper: null,

    init() {
        this.overlay = document.getElementById('player-overlay');
        this.wrapper = document.getElementById('player-iframe-wrapper');

        document.getElementById('player-back').addEventListener('click', () => {
            this.close();
        });
    },

    isOpen() {
        return this.overlay && this.overlay.classList.contains('active');
    },

    play(item) {
        if (!item || !item.playerId) return;

        const url = getPlayerUrl(item);
        document.getElementById('player-title').textContent = item.title;

        this.wrapper.innerHTML = '';
        const iframe = document.createElement('iframe');
        iframe.src = url;
        iframe.setAttribute('allowfullscreen', '');
        iframe.setAttribute('allow', 'autoplay; encrypted-media; picture-in-picture; fullscreen; accelerometer; gyroscope');
        iframe.setAttribute('autoplay', '');
        iframe.setAttribute('loading', 'eager');
        iframe.setAttribute('frameborder', '0');
        iframe.setAttribute('scrolling', 'no');
        iframe.title = item.title;
        iframe.style.width = '100%';
        iframe.style.height = '100%';
        iframe.style.border = 'none';
        this.wrapper.appendChild(iframe);

        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
        setTimeout(() => {
            this.wrapper.innerHTML = '';
        }, 400);
    }
};


const CategoryModal = {
    overlay: null,
    currentCategory: null,

    init() {
        // Criar overlay do modal de categoria dinamicamente
        this.overlay = document.createElement('div');
        this.overlay.className = 'category-modal-overlay';
        this.overlay.innerHTML = `
            <div class="category-modal">
                <button class="category-modal-close">
                    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5">
                        <path d="M18 6L6 18M6 6l12 12"/>
                    </svg>
                </button>
                <div class="category-modal-header">
                    <h2 class="category-modal-title"></h2>
                </div>
                <div class="category-modal-grid"></div>
            </div>
        `;
        document.body.appendChild(this.overlay);

        const closeBtn = this.overlay.querySelector('.category-modal-close');
        closeBtn.addEventListener('click', () => this.close());
        this.overlay.addEventListener('click', (e) => {
            if (e.target === this.overlay) this.close();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && this.overlay.classList.contains('active')) {
                this.close();
            }
        });
    },

    open(category) {
        if (!category) return;
        this.currentCategory = category;

        const titleEl = this.overlay.querySelector('.category-modal-title');
        titleEl.textContent = category.title;

        const gridEl = this.overlay.querySelector('.category-modal-grid');
        gridEl.innerHTML = '';

        category.movies.forEach(movie => {
            gridEl.appendChild(UI.createMovieCard(movie));
        });

        this.overlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    },

    close() {
        this.overlay.classList.remove('active');
        document.body.style.overflow = '';
        this.currentCategory = null;
    }
};
