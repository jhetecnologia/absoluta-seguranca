document.addEventListener("DOMContentLoaded", () => {
    "use strict";

    /* =========================================
       MENU MOBILE
    ========================================= */

    const menuToggle = document.querySelector(".menu-toggle");
    const nav = document.querySelector(".header nav");

    if (menuToggle && nav) {
        const fecharMenu = (devolverFoco = false) => {
            nav.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
            menuToggle.setAttribute("aria-label", "Abrir menu");

            if (devolverFoco) menuToggle.focus();
        };

        menuToggle.addEventListener("click", () => {
            const aberto = !nav.classList.contains("active");

            nav.classList.toggle("active", aberto);
            menuToggle.setAttribute("aria-expanded", String(aberto));
            menuToggle.setAttribute(
                "aria-label",
                aberto ? "Fechar menu" : "Abrir menu"
            );
        });

        nav.addEventListener("click", event => {
            if (event.target.closest("a")) fecharMenu();
        });

        document.addEventListener("keydown", event => {
            if (event.key === "Escape" && nav.classList.contains("active")) {
                fecharMenu(true);
            }
        });

        document.addEventListener("click", event => {
            if (
                nav.classList.contains("active") &&
                !nav.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {
                fecharMenu();
            }
        });

        window.addEventListener("resize", () => {
            if (window.innerWidth > 768) fecharMenu();
        }, { passive: true });
    }

    /* =========================================
       CARROSSEL — CRIANÇAS E PETS
    ========================================= */

    const carousel = document.querySelector(".familia-carrossel");

    if (carousel) {
        const slidesContainer = carousel.querySelector(".familia-slides");
        const slides = Array.from(carousel.querySelectorAll(".familia-slide"));
        const anterior = carousel.querySelector(".carrossel-btn.anterior");
        const proximo = carousel.querySelector(".carrossel-btn.proximo");
        const indicadores = Array.from(carousel.querySelectorAll(".indicador"));

        const movimentoReduzido = window.matchMedia(
            "(prefers-reduced-motion: reduce)"
        );

        let slideAtual = 0;
        let inicioX = 0;
        let inicioY = 0;
        let arrastando = false;

        if (slidesContainer && slides.length) {
            function mostrarSlide(index) {
                slideAtual = (index + slides.length) % slides.length;

                slidesContainer.style.transition = movimentoReduzido.matches
                    ? "none"
                    : "";

                slidesContainer.style.transform =
                    `translateX(-${slideAtual * 100}%)`;

                slides.forEach((slide, i) => {
                    const ativo = i === slideAtual;

                    slide.classList.toggle("ativo", ativo);
                    slide.setAttribute("aria-hidden", String(!ativo));
                    slide.inert = !ativo;
                });

                indicadores.forEach((indicador, i) => {
                    const ativo = i === slideAtual;

                    indicador.classList.toggle("ativo", ativo);

                    if (ativo) {
                        indicador.setAttribute("aria-current", "true");
                    } else {
                        indicador.removeAttribute("aria-current");
                    }
                });
            }

            anterior?.addEventListener("click", () => {
                mostrarSlide(slideAtual - 1);
            });

            proximo?.addEventListener("click", () => {
                mostrarSlide(slideAtual + 1);
            });

            indicadores.forEach((indicador, index) => {
                indicador.addEventListener("click", () => {
                    mostrarSlide(index);
                });
            });

            carousel.addEventListener("keydown", event => {
                if (event.altKey || event.ctrlKey || event.metaKey) return;

                if (event.key === "ArrowLeft") {
                    event.preventDefault();
                    mostrarSlide(slideAtual - 1);
                }

                if (event.key === "ArrowRight") {
                    event.preventDefault();
                    mostrarSlide(slideAtual + 1);
                }
            });

            carousel.addEventListener("pointerdown", event => {
                if (event.pointerType === "mouse" && event.button !== 0) return;

                if (event.target.closest("button, a, input, select, textarea, label")) {
                    arrastando = false;
                    return;
                }

                inicioX = event.clientX;
                inicioY = event.clientY;
                arrastando = true;
            }, { passive: true });

            carousel.addEventListener("pointerup", event => {
                if (!arrastando) return;

                arrastando = false;

                const distanciaX = event.clientX - inicioX;
                const distanciaY = event.clientY - inicioY;

                if (
                    Math.abs(distanciaX) < 50 ||
                    Math.abs(distanciaX) <= Math.abs(distanciaY)
                ) return;

                mostrarSlide(
                    distanciaX < 0 ? slideAtual + 1 : slideAtual - 1
                );
            }, { passive: true });

            carousel.addEventListener("pointercancel", () => {
                arrastando = false;
            });

            movimentoReduzido.addEventListener?.("change", () => {
                if (movimentoReduzido.matches) {
                    slidesContainer.style.transition = "none";
                } else {
                    slidesContainer.style.transition = "";
                }
            });

            mostrarSlide(0);
        }
    }

    /* =========================================
       RASTREAMENTO DO WHATSAPP
       GOOGLE ANALYTICS 4
    ========================================= */

    document.querySelectorAll(".js-whatsapp").forEach(link => {
        link.addEventListener("click", () => {
            const dadosEvento = {
                link_url: link.href,
                link_text: link.textContent.trim(),
                transport_type: "beacon"
            };

            if (typeof window.gtag === "function") {
                window.gtag("event", "clique_whatsapp", dadosEvento);
            } else if (Array.isArray(window.dataLayer)) {
                window.dataLayer.push([
                    "event",
                    "clique_whatsapp",
                    dadosEvento
                ]);
            }
        });
    });

});
