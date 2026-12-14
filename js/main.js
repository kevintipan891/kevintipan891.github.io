/* =============================================================
   main.js — Funcions JavaScript del portafolis
   Projecte: M0373 RA2 P2 — Portafolis professional
   Autor: Kevin Tipán
   1. Menú de navegació per a mòbil
   2. Any actual al peu de pàgina
   3. Confirmació del formulari de contacte (demostratiu, sense enviament)
   4. Efecte d'escriptura de la portada (typed.js de la plantilla)
   5. Visor d'imatges de la galeria (teclat, fletxes i gest de lliscar)
   6. Botó per tornar a dalt i capçalera en desplaçar-se
   7. Aparicions suaus en entrar a la pantalla
   ============================================================= */

document.addEventListener("DOMContentLoaded", function () {
  var reduirMoviment = window.matchMedia("(prefers-reduced-motion: reduce)");

  /* ---------- 1. Menú desplegable per a mòbil ---------- */
  var boto = document.querySelector(".boto-menu");
  var menu = document.getElementById("navegacio-principal");

  if (boto && menu) {
    boto.addEventListener("click", function () {
      var obert = menu.classList.toggle("obert");
      // Mantenim l'estat del botó accessible per a lectors de pantalla
      boto.setAttribute("aria-expanded", obert ? "true" : "false");
      boto.querySelector(".boto-menu__text").textContent = obert ? "Tanca" : "Menú";
    });

    // Tanquem el menú en triar una opció
    menu.addEventListener("click", function (event) {
      if (event.target.tagName === "A" && menu.classList.contains("obert")) {
        menu.classList.remove("obert");
        boto.setAttribute("aria-expanded", "false");
        boto.querySelector(".boto-menu__text").textContent = "Menú";
      }
    });
  }

  /* ---------- 2. Any actual al peu de pàgina ---------- */
  var any = document.getElementById("any-actual");
  if (any) {
    any.textContent = new Date().getFullYear();
  }

  /* ---------- 3. Formulari de contacte ---------- */
  // El formulari no envia dades a cap servidor: només valida al navegador
  // i mostra un missatge de confirmació.
  var formulari = document.getElementById("formulari-contacte");
  var missatge = document.getElementById("missatge-enviat");

  if (formulari && missatge) {
    formulari.addEventListener("submit", function (event) {
      event.preventDefault();

      if (!formulari.checkValidity()) {
        formulari.reportValidity();
        return;
      }

      missatge.classList.add("visible");
      missatge.textContent =
        "Gràcies, " +
        formulari.elements.nom.value.trim() +
        ". El formulari ha passat la validació correctament, però és demostratiu: no s'ha enviat cap missatge.";
      formulari.reset();
      missatge.focus();
    });
  }

  /* ---------- 4. Efecte d'escriptura de la portada ---------- */
  // Reaprofitem el component typed.js que porta la plantilla Personal.
  // Si l'usuari ha demanat menys moviment, mostrem només el primer rol.
  var elementEscrit = document.querySelector(".typed");

  if (elementEscrit && typeof Typed !== "undefined") {
    var rols = elementEscrit.getAttribute("data-typed-items").split(",");
    var escritor = null;

    function aturaEscriptura() {
      if (escritor) {
        escritor.destroy();
        escritor = null;
      }
      elementEscrit.textContent = rols[0];
    }

    if (reduirMoviment.matches) {
      elementEscrit.textContent = rols[0];
    } else {
      escritor = new Typed(".typed", {
        strings: rols,
        loop: true,
        typeSpeed: 70,
        backSpeed: 40,
        backDelay: 2200
      });

      // Si canvia la preferència mentre es navega, ho respectem
      reduirMoviment.addEventListener("change", function (event) {
        if (event.matches) {
          aturaEscriptura();
        }
      });
    }
  }

  /* ---------- 5. Visor d'imatges de la galeria ---------- */
  var visor = document.getElementById("visor");

  if (visor) {
    var imatgeVisor = document.getElementById("visor-imatge");
    var titolVisor = document.getElementById("visor-titol");
    var textVisor = document.getElementById("visor-text");
    var comptador = document.getElementById("visor-comptador");
    var botoTancar = visor.querySelector(".visor__tancar");
    var botoAnterior = visor.querySelector(".visor__nav--anterior");
    var botoSeguent = visor.querySelector(".visor__nav--seguent");
    var enllacos = [];
    var indexActual = -1;
    var origen = null;
    // Imatge transparent 1x1 perquè l'element img sempre tingui un src vàlid
    var imatgeBuida =
      "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

    // Retorna totes les imatges de la galeria, per poder passar-ne una darrere l'altra
    function llistaDe() {
      return Array.prototype.slice.call(document.querySelectorAll(".galeria__obert"));
    }

    function mostra(nouIndex) {
      if (!enllacos.length) {
        return;
      }

      indexActual = (nouIndex + enllacos.length) % enllacos.length;
      var enllac = enllacos[indexActual];
      var imatge = enllac.querySelector("img");

      imatgeVisor.src = enllac.getAttribute("href");
      imatgeVisor.alt = imatge ? imatge.alt : "";
      titolVisor.textContent = enllac.getAttribute("data-titol") || "";
      textVisor.textContent = enllac.getAttribute("data-text") || "";
      comptador.textContent = (indexActual + 1) + " / " + enllacos.length;

      var multiple = enllacos.length > 1;
      botoAnterior.hidden = !multiple;
      botoSeguent.hidden = !multiple;

      // Precarreguem la imatge anterior i la següent perquè el canvi sigui àgil
      if (multiple) {
        [indexActual - 1, indexActual + 1].forEach(function (i) {
          var vei = enllacos[(i + enllacos.length) % enllacos.length];
          var pre = new Image();
          pre.src = vei.getAttribute("href");
        });
      }
    }

    function obre(enllac) {
      enllacos = llistaDe(enllac);
      origen = enllac;
      visor.hidden = false;
      document.body.classList.add("cos-obert");
      mostra(enllacos.indexOf(enllac));
      botoTancar.focus();
    }

    function tanca() {
      visor.hidden = true;
      document.body.classList.remove("cos-obert");
      imatgeVisor.src = imatgeBuida;
      if (origen) {
        origen.focus();
      }
      origen = null;
    }

    Array.prototype.forEach.call(document.querySelectorAll(".galeria__obert"), function (enllac) {
      enllac.addEventListener("click", function (event) {
        // Respectem Ctrl/Cmd/Shift/clic amb el botó del mig per obrir en una pestanya
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          return;
        }
        event.preventDefault();
        obre(enllac);
      });
    });

    botoTancar.addEventListener("click", tanca);
    botoAnterior.addEventListener("click", function () {
      mostra(indexActual - 1);
    });
    botoSeguent.addEventListener("click", function () {
      mostra(indexActual + 1);
    });

    // Un clic al fons fosc tanca el visor
    visor.addEventListener("click", function (event) {
      if (event.target === visor) {
        tanca();
      }
    });

    document.addEventListener("keydown", function (event) {
      if (visor.hidden) {
        return;
      }

      if (event.key === "Escape") {
        tanca();
      } else if (event.key === "ArrowLeft") {
        mostra(indexActual - 1);
      } else if (event.key === "ArrowRight") {
        mostra(indexActual + 1);
      } else if (event.key === "Tab") {
        // Mantenim el focus dins del diàleg mentre és obert
        var focusables = [botoTancar, botoAnterior, botoSeguent].filter(function (element) {
          return !element.hidden;
        });
        var posicio = focusables.indexOf(document.activeElement);

        if (event.shiftKey && posicio <= 0) {
          event.preventDefault();
          focusables[focusables.length - 1].focus();
        } else if (!event.shiftKey && posicio === focusables.length - 1) {
          event.preventDefault();
          focusables[0].focus();
        }
      }
    });

    // Gest de lliscar en mòbil
    var iniciX = 0;
    visor.addEventListener(
      "touchstart",
      function (event) {
        if (event.touches.length === 1) {
          iniciX = event.touches[0].clientX;
        }
      },
      { passive: true }
    );

    visor.addEventListener(
      "touchend",
      function (event) {
        var desplacament = event.changedTouches[0].clientX - iniciX;
        if (Math.abs(desplacament) > 60 && enllacos.length > 1) {
          mostra(indexActual + (desplacament < 0 ? 1 : -1));
        }
      },
      { passive: true }
    );
  }

  /* ---------- 6. Botó per tornar a dalt i capçalera ---------- */
  var capcalera = document.querySelector(".capcalera");
  var tornaDalt = document.createElement("button");
  tornaDalt.type = "button";
  tornaDalt.className = "torna-dalt";
  tornaDalt.setAttribute("aria-label", "Torna a l'inici de la pàgina");
  tornaDalt.innerHTML = '<span aria-hidden="true">&#8593;</span>';
  document.body.appendChild(tornaDalt);

  function actualitzaDesplacament() {
    var desplacat = window.scrollY > 12;
    if (capcalera) {
      capcalera.classList.toggle("es-desplacada", desplacat);
    }
    tornaDalt.classList.toggle("visible", window.scrollY > 500);
  }

  window.addEventListener("scroll", actualitzaDesplacament, { passive: true });
  actualitzaDesplacament();

  tornaDalt.addEventListener("click", function () {
    window.scrollTo({
      top: 0,
      behavior: reduirMoviment.matches ? "auto" : "smooth"
    });
    var logo = document.querySelector(".logo");
    if (logo) {
      logo.focus({ preventScroll: true });
    }
  });

  /* ---------- 7. Aparicions suaus en entrar a la pantalla ---------- */
  // Equivalent lleuger de les animacions AOS de la plantilla: només
  // s'aplica si el navegador ho pot fer i l'usuari no ha demanat menys moviment.
  if ("IntersectionObserver" in window && !reduirMoviment.matches) {
    document.documentElement.classList.add("js-revela");

    var objectius = document.querySelectorAll(".seccio > .contenidor > *");
    var observador = new IntersectionObserver(
      function (entrades) {
        entrades.forEach(function (entrada) {
          if (entrada.isIntersecting) {
            entrada.target.classList.add("es-visible");
            observador.unobserve(entrada.target);
          }
        });
      },
      { rootMargin: "0px 0px -8% 0px", threshold: 0.08 }
    );

    Array.prototype.forEach.call(objectius, function (element) {
      var posicio = Array.prototype.indexOf.call(element.parentNode.children, element);
      element.classList.add("revela");
      element.style.transitionDelay = Math.min(posicio, 3) * 70 + "ms";
      observador.observe(element);
    });

    // Xarxa de seguretat: passat un moment, tot és visible encara que
    // l'observador no s'hagi activat (impressió, captures o navegadors antics).
    window.setTimeout(function () {
      Array.prototype.forEach.call(objectius, function (element) {
        element.classList.add("es-visible");
      });
    }, 1600);
  }
});
