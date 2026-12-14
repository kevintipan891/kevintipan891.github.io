# Portafolis personal — Kevin Tipán

Lloc web personal de **Kevin Tipán**, tècnic en Sistemes Microinformàtics i Xarxes i estudiant
d'Administració de Sistemes Informàtics en Xarxa (ASIX) amb perfil de ciberseguretat.

Projecte de la pràctica **M0373 RA2 P2 — Projecte Web** (Llenguatge de marques). El lloc presenta el
perfil professional, l'experiència, la formació, les competències i projectes, una galeria d'imatges i
un formulari de contacte amb validació HTML5.

## Accés

- Adreça prevista del lloc (GitHub Pages, en publicar-se): <https://kevintipan891.github.io/>
- Repositori: <https://github.com/kevintipan891/kevintipan891.github.io>
- Informe tècnic: [`informe/informe.pdf`](informe/informe.pdf)

El lloc encara no s'ha publicat: per veure'l ara, obre `index.html` o arrenca el servidor local que
s'explica a continuació.

Per veure'l en local, obre `index.html` al navegador o arrenca un servidor estàtic a l'arrel del
repositori:

```bash
python -m http.server 8000
# després obre http://localhost:8000
```

No cal cap instal·lació ni compilació: és un lloc estàtic amb HTML, CSS i JavaScript.

## Pàgines

| Fitxer | Contingut |
| --- | --- |
| `index.html` | Portada amb foto, nom, titulació, presentació breu, botons de CV i contacte, i quatre targetes resum |
| `sobre-mi.html` | «Qui soc», trajectòria en línia de temps i accés al CV |
| `projectes.html` | Taula única de competències (àrea, tecnologies i nivell) i sis projectes amb imatge |
| `galeria.html` | Imatges agrupades per projecte, amb títol, descripció, visor i descàrrega del `.pkt` |
| `contacte.html` | Correu, telèfon, ubicació i formulari HTML5 amb nom, correu, assumpte i missatge |
| `cv.html` | Currículum en HTML amb disseny de full A4, pensat per imprimir-se o desar-se com a PDF |
| `carta.html` | Carta de presentació breu, amb el mateix disseny i sense repetir les dades del currículum |

## Estructura de directoris

```
kevintipan891.github.io/
├── index.html
├── projectes.html
├── galeria.html
├── sobre-mi.html
├── contacte.html
├── cv.html
├── carta.html
├── fitxers/
│   └── topologia-xarxa-vlans.pkt
├── informe/
│   └── informe.pdf
├── css/
│   ├── styles.css
│   └── cv.css
├── js/
│   ├── main.js
│   └── vendor/
│       └── typed.umd.js
├── imatges/
│   ├── favicon.png
│   ├── foto-perfil.jpg
│   └── galeria/
│       ├── area-maquinari.svg
│       ├── projecte-active-directory.svg
│       ├── projecte-linux.svg
│       ├── projecte-portfolio-web.svg
│       ├── projecte-wordpress.svg
│       ├── projecte-xarxa-topologia.png
│       └── web-portada.jpg
└── README.md
```

El repositori és la carpeta publicada: `index.html` és a l'arrel perquè GitHub Pages el trobi. La
carpeta `js/` s'afegeix a l'estructura d'exemple de l'enunciat perquè el lloc fa servir un petit
script per al menú, el formulari, l'efecte d'escriptura i el visor d'imatges.

## Tecnologies i tècniques

- **HTML5 semàntic**: `header`, `nav`, `main`, `section`, `article`, `aside` i `footer`, amb jerarquia de
  títols, llistes i una taula amb `caption`, `thead`, `tbody` i `th`.
- **CSS extern compartit** (`css/styles.css`) amb variables, Flexbox per al layout (capçalera, portada,
  targetes, taula i formulari), CSS Grid per a la galeria i pseudoclasses `:hover`, `:focus-visible` i
  `:user-invalid`.
- **Disseny adaptable** amb `media queries` a 992 px, 768 px i 480 px: el menú passa a desplegable, la
  galeria va de 3 a 2 i a 1 columna, la portada s'apila, la taula es converteix en fitxes i els camps del
  formulari ocupen tota l'amplada.
- **JavaScript** (`js/main.js`): obertura i tancament del menú mòbil amb `aria-expanded`, any actual al
  peu, confirmació del formulari després de validar-lo, efecte d'escriptura a la portada amb
  `typed.js`, visor d'imatges amb fletxes i tecles, botó per tornar a dalt, capçalera en desplaçar-se i
  aparicions suaus. Tot el moviment es desactiva si el sistema demana menys moviment.
- **Accessibilitat**: enllaç de salt, etiquetes associades als camps, textos alternatius descriptius,
  contrast alt, focus visible, fil d'Ariadna a les pàgines interiors i navegació completa amb teclat
  (inclòs el visor: Escape per tancar i fletxes per canviar d'imatge).

## Plantilla d'origen

El disseny parteix de la plantilla **Personal** de BootstrapMade
(<https://bootstrapmade.com/personal-free-resume-bootstrap-template/>, ús lliure amb atribució). La
plantilla original es conserva a la carpeta `_plantilla-Personal/` de la carpeta pare, fora del
repositori, només com a referència.
S'ha **reconstruït tot el codi** amb HTML i CSS propis: no s'utilitzen Bootstrap ni la resta de
llibreries de la plantilla, només `typed.js` per a l'efecte d'escriptura de la portada. Es mantenen la
paleta fosca amb accent verd, la tipografia Poppins/Roboto, l'efecte d'escriptura i l'esquema de portada
amb fotografia; el fons de la portada, però, és propi (gradients i retícula CSS), perquè la imatge de la
plantilla no encaixava amb el perfil. Se substitueixen les pàgines de demostració per les sis pàgines
d'aquest projecte amb contingut propi.

## Formulari

El formulari és **demostratiu**: valida les dades al navegador (`required`, `type`, `minlength`,
`maxlength`, `pattern`) i mostra un missatge de confirmació, però no envia cap correu perquè no hi ha cap
servei connectat. El contacte real es fa per correu o telèfon.

## Validació i proves

- HTML: les set pàgines passen el validador del W3C (<https://validator.w3.org/nu/>) sense errors.
- CSS: `css/styles.css` i `css/cv.css` passen el validador Jigsaw
  (<https://jigsaw.w3.org/css-validator/>) amb 0 errors.
- Enllaços interns, identificadors, textos alternatius i etiquetes dels camps revisats amb un script local.
- Disseny comprovat a 390 px i 1920 px, i navegació amb teclat.

## Notes

- La galeria té dues captures reals: la portada d'aquest lloc i la topologia simulada a Cisco Packet
  Tracer. S'hi afegiran els projectes nous quan estiguin documentats. El `.pkt` del projecte de xarxa
  es pot descarregar des de la galeria i des de la fitxa de projectes.
- L'únic document a part de les pàgines és l'informe tècnic (`informe/informe.pdf`). El botó «Descarregar CV» obre
  `cv.html`, una pàgina imprimible que el navegador pot desar com a PDF amb el botó corresponent. Els
  documents originals es guarden al Drive i el contacte es fa per correu o telèfon.
- `cv.html` i `carta.html` comparteixen el full d'estils `css/cv.css` i s'imprimeixen en A4 amb una
  versió específica per a paper (`@page` i `@media print`). El currículum mostra el grau superior d'ASIX
  com a **en curs**; la carta no repeteix la llista de competències ni el nivell d'idiomes, que ja
  figuren al currículum.
