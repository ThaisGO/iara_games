// ==========================================
// HOME: busca, filtros, ações rápidas e avisos
// ==========================================
// Tudo aqui funciona sem servidor: os dados ficam no próprio HTML
// e o estado (favoritos, carrinho, aviso fechado) fica no navegador.

(function () {
    "use strict";

    // ------------------------------------------
    // Armazenamento local (pode falhar em aba anônima)
    // ------------------------------------------
    const storage = {
        get(key, fallback) {
            try {
                const value = localStorage.getItem(key);
                return value === null ? fallback : JSON.parse(value);
            } catch (e) {
                return fallback;
            }
        },
        set(key, value) {
            try {
                localStorage.setItem(key, JSON.stringify(value));
            } catch (e) {
                /* sem armazenamento: o estado vale só nesta visita */
            }
        },
    };

    // Remove acentos e caixa para comparar textos ("acao" encontra "Ação")
    const normalize = (text) =>
        text.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().trim();

    // ------------------------------------------
    // TOAST com ação (ex.: Desfazer)
    // ------------------------------------------
    const toastRegion = document.querySelector("[data-toast-region]");
    let toastTimer;

    function showToast(message, action) {
        if (!toastRegion) return;
        clearTimeout(toastTimer);
        toastRegion.innerHTML = "";

        const toast = document.createElement("div");
        toast.className = "iara-toast";

        const icon = document.createElement("span");
        icon.className = "ui-icon icon-check iara-toast__icon";
        icon.setAttribute("aria-hidden", "true");

        const text = document.createElement("p");
        text.className = "iara-toast__text";
        text.textContent = message;

        toast.append(icon, text);

        if (action) {
            const button = document.createElement("button");
            button.type = "button";
            button.className = "iara-toast__action";
            button.textContent = action.label;
            button.addEventListener("click", () => {
                action.onClick();
                hideToast();
            });
            toast.append(button);
        }

        const close = document.createElement("button");
        close.type = "button";
        close.className = "iara-toast__close";
        close.setAttribute("aria-label", "Fechar aviso");
        close.innerHTML = '<span class="ui-icon icon-close" aria-hidden="true"></span>';
        close.addEventListener("click", hideToast);
        toast.append(close);

        toastRegion.append(toast);
        toastTimer = setTimeout(hideToast, 6000);
    }

    function hideToast() {
        clearTimeout(toastTimer);
        if (toastRegion) toastRegion.innerHTML = "";
    }

    // ------------------------------------------
    // AVISO DE BOAS-VINDAS (fecha e não volta)
    // ------------------------------------------
    const banner = document.querySelector("[data-welcome-banner]");
    if (banner) {
        if (storage.get("iara:banner-fechado", false)) {
            banner.remove();
        } else {
            banner.querySelector("[data-dismiss-banner]")?.addEventListener("click", () => {
                banner.remove();
                storage.set("iara:banner-fechado", true);
                showToast("Aviso fechado. O desconto continua valendo quando você criar a conta.", {
                    label: "Desfazer",
                    onClick: () => {
                        storage.set("iara:banner-fechado", false);
                        location.reload();
                    },
                });
            });
        }
    }

    // ------------------------------------------
    // CARRINHO (contador no topo e na barra inferior)
    // ------------------------------------------
    let cart = storage.get("iara:carrinho", []);

    function renderCart() {
        document.querySelectorAll("[data-cart-count]").forEach((badge) => {
            badge.textContent = cart.length;
            badge.hidden = cart.length === 0;
        });
        document.querySelectorAll("[data-cart-link]").forEach((link) => {
            const label = cart.length === 1 ? "1 item" : `${cart.length} itens`;
            link.setAttribute("aria-label", `Carrinho, ${label}`);
        });
        document.querySelectorAll(".game-card").forEach((card) => {
            const inCart = cart.includes(card.dataset.game);
            const button = card.querySelector("[data-add-cart]");
            if (!button) return;
            button.classList.toggle("is-active", inCart);
            button.setAttribute("aria-pressed", String(inCart));
        });
    }

    function setCart(next) {
        cart = next;
        storage.set("iara:carrinho", cart);
        renderCart();
    }

    // ------------------------------------------
    // FAVORITOS
    // ------------------------------------------
    let favorites = storage.get("iara:favoritos", []);

    function renderFavorites() {
        document.querySelectorAll(".game-card").forEach((card) => {
            const button = card.querySelector("[data-favorite]");
            if (!button) return;
            const isFavorite = favorites.includes(card.dataset.game);
            button.setAttribute("aria-pressed", String(isFavorite));
            button.classList.toggle("is-active", isFavorite);
            const icon = button.querySelector(".ui-icon");
            icon.classList.toggle("icon-desejos", !isFavorite);
            icon.classList.toggle("icon-desejos-filled", isFavorite);
        });
    }

    function setFavorites(next) {
        favorites = next;
        storage.set("iara:favoritos", favorites);
        renderFavorites();
    }

    // Ações rápidas dos cards
    document.querySelectorAll(".game-card").forEach((card) => {
        const id = card.dataset.game;
        const title = card.querySelector(".game-card__link")?.textContent.trim() ?? "Jogo";

        card.querySelector("[data-favorite]")?.addEventListener("click", () => {
            const before = [...favorites];
            if (favorites.includes(id)) {
                setFavorites(favorites.filter((g) => g !== id));
                showToast(`${title} saiu da lista de desejos.`, {
                    label: "Desfazer",
                    onClick: () => setFavorites(before),
                });
            } else {
                setFavorites([...favorites, id]);
                showToast(`${title} foi para a lista de desejos.`, {
                    label: "Desfazer",
                    onClick: () => setFavorites(before),
                });
            }
        });

        card.querySelector("[data-add-cart]")?.addEventListener("click", () => {
            const before = [...cart];
            if (cart.includes(id)) {
                setCart(cart.filter((g) => g !== id));
                showToast(`${title} saiu do carrinho.`, {
                    label: "Desfazer",
                    onClick: () => setCart(before),
                });
            } else {
                setCart([...cart, id]);
                showToast(`${title} foi adicionado ao carrinho.`, {
                    label: "Desfazer",
                    onClick: () => setCart(before),
                });
            }
        });
    });

    // Clicar em qualquer parte do card abre o jogo (menos nas ações rápidas)
    document.querySelectorAll(".game-card").forEach((card) => {
        card.addEventListener("click", (e) => {
            if (e.target.closest("button, a")) return;
            const link = card.querySelector(".game-card__link");
            if (link && !window.getSelection().toString()) link.click();
        });
    });

    renderCart();
    renderFavorites();

    // ------------------------------------------
    // FILTROS DA VITRINE
    // ------------------------------------------
    const chips = document.querySelectorAll(".filter-chip");
    const cards = document.querySelectorAll(".games-grid .game-card");
    const status = document.querySelector("[data-games-status]");
    const empty = document.querySelector("[data-games-empty]");

    function applyFilter(filter, query) {
        let visible = 0;
        const q = query ? normalize(query) : "";

        cards.forEach((card) => {
            const tags = (card.dataset.tags || "").split(" ");
            const byFilter =
                filter === "todos" || card.dataset.genre === filter || tags.includes(filter);
            const byQuery = !q || normalize(card.textContent).includes(q);
            const show = byFilter && byQuery;
            card.hidden = !show;
            if (show) visible++;
        });

        chips.forEach((chip) => chip.setAttribute("aria-pressed", String(chip.dataset.filter === filter)));

        if (status) {
            const suffix = q ? ` para "${query}"` : "";
            status.textContent = `Mostrando ${visible} de ${cards.length} jogos${suffix}`;
        }
        if (empty) empty.hidden = visible > 0;
    }

    chips.forEach((chip) => chip.addEventListener("click", () => applyFilter(chip.dataset.filter)));
    document.querySelector("[data-clear-filters]")?.addEventListener("click", () => applyFilter("todos"));

    // Cards de categoria filtram a vitrine em vez de levar a uma página vazia
    document.querySelectorAll("[data-category-filter]").forEach((link) => {
        link.addEventListener("click", () => applyFilter(link.dataset.categoryFilter));
    });

    // ------------------------------------------
    // BUSCA COM SUGESTÕES
    // ------------------------------------------
    const form = document.querySelector("[data-search]");
    const input = document.getElementById("busca");
    const list = document.getElementById("busca-sugestoes");

    // Índice montado a partir dos próprios cards e categorias da página
    const index = [];
    cards.forEach((card) => {
        const link = card.querySelector(".game-card__link");
        index.push({
            type: "Jogos",
            label: link.textContent.trim(),
            detail: card.querySelector(".game-card__studio")?.textContent.trim() ?? "",
            href: link.getAttribute("href"),
        });
    });
    cards.forEach((card) => {
        const studio = card.querySelector(".game-card__studio")?.textContent.split("·")[0].trim();
        if (studio) {
            index.push({ type: "Estúdios", label: studio, detail: card.querySelector(".game-card__link").textContent.trim(), query: studio });
        }
    });
    document.querySelectorAll("[data-category-filter]").forEach((link) => {
        index.push({
            type: "Categorias",
            label: link.querySelector("h3").textContent.trim(),
            detail: link.querySelector(".category-card__count")?.textContent.trim() ?? "",
            filter: link.dataset.categoryFilter,
        });
    });

    let activeIndex = -1;
    let results = [];

    function closeList() {
        if (!list) return;
        list.hidden = true;
        input.setAttribute("aria-expanded", "false");
        input.removeAttribute("aria-activedescendant");
        activeIndex = -1;
    }

    function renderList() {
        const q = normalize(input.value);
        list.innerHTML = "";
        activeIndex = -1;

        if (!q) {
            closeList();
            return;
        }

        results = index.filter((item) => normalize(`${item.label} ${item.detail}`).includes(q)).slice(0, 8);

        if (results.length === 0) {
            const none = document.createElement("p");
            none.className = "search-suggestions__empty";
            none.textContent = `Nenhum resultado para "${input.value}". Tente o nome de um jogo, estúdio ou gênero.`;
            list.append(none);
        } else {
            let lastType = "";
            results.forEach((item, i) => {
                if (item.type !== lastType) {
                    const heading = document.createElement("p");
                    heading.className = "search-suggestions__group";
                    heading.setAttribute("role", "presentation");
                    heading.textContent = item.type;
                    list.append(heading);
                    lastType = item.type;
                }
                const option = document.createElement("div");
                option.className = "search-suggestions__item";
                option.id = `busca-opcao-${i}`;
                option.setAttribute("role", "option");
                option.setAttribute("aria-selected", "false");
                option.innerHTML = `<span class="search-suggestions__label"></span><span class="search-suggestions__detail"></span>`;
                option.querySelector(".search-suggestions__label").textContent = item.label;
                option.querySelector(".search-suggestions__detail").textContent = item.detail;
                option.addEventListener("mousedown", (e) => {
                    e.preventDefault();
                    choose(i);
                });
                list.append(option);
            });
        }

        list.hidden = false;
        input.setAttribute("aria-expanded", "true");
    }

    function highlight(i) {
        const options = list.querySelectorAll("[role=option]");
        options.forEach((o, n) => o.setAttribute("aria-selected", String(n === i)));
        activeIndex = i;
        if (options[i]) {
            input.setAttribute("aria-activedescendant", options[i].id);
            options[i].scrollIntoView({ block: "nearest" });
        }
    }

    function goToShowcase() {
        document.getElementById("escolhas")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }

    function choose(i) {
        const item = results[i];
        if (!item) return;
        closeList();
        if (item.href) {
            location.href = item.href;
        } else if (item.filter) {
            input.value = "";
            applyFilter(item.filter);
            goToShowcase();
        } else if (item.query) {
            input.value = item.query;
            applyFilter("todos", item.query);
            goToShowcase();
        }
    }

    if (form && input && list) {
        input.addEventListener("input", renderList);
        input.addEventListener("focus", () => input.value && renderList());
        input.addEventListener("blur", closeList);

        input.addEventListener("keydown", (e) => {
            const count = list.querySelectorAll("[role=option]").length;
            if (e.key === "ArrowDown" && count) {
                e.preventDefault();
                highlight((activeIndex + 1) % count);
            } else if (e.key === "ArrowUp" && count) {
                e.preventDefault();
                highlight((activeIndex - 1 + count) % count);
            } else if (e.key === "Escape") {
                closeList();
            }
        });

        // Enter: abre a sugestão destacada ou filtra a vitrine pelo texto
        form.addEventListener("submit", (e) => {
            e.preventDefault();
            if (activeIndex >= 0) {
                choose(activeIndex);
                return;
            }
            closeList();
            applyFilter("todos", input.value);
            goToShowcase();
        });

        // Limpar o campo (x do input type=search) mostra tudo de novo
        input.addEventListener("search", () => {
            if (!input.value) applyFilter("todos");
        });

        // Atalho "/" para buscar de qualquer lugar da página
        document.addEventListener("keydown", (e) => {
            const tag = document.activeElement?.tagName;
            if (e.key === "/" && tag !== "INPUT" && tag !== "TEXTAREA") {
                e.preventDefault();
                input.focus();
            }
        });

        document.querySelectorAll("[data-focus-search]").forEach((link) =>
            link.addEventListener("click", (e) => {
                e.preventDefault();
                window.scrollTo({ top: 0, behavior: "smooth" });
                input.focus();
            })
        );
    }
})();
