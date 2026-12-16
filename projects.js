/*
 * ELENCO PROGETTI — unica fonte per la griglia in home e per le pagine di dettaglio.
 *
 * Per ogni progetto:
 *   slug        nome della cartella in img/progetti/ e indirizzo della pagina (progetto.html?p=slug)
 *   tipo        "residenziale" | "commerciale"
 *   stato       "in-corso" | "consegnato"
 *   foto        quante foto ci sono in img/progetti/<slug>/ (01.jpg, 02.jpg, ...). 0 = nessuna foto
 *   copertina   numero della foto da usare come copertina (default 1)
 *   anno, luogo, architetto, cliente, descrizione
 *   architettoUrl  (facoltativo) sito dell'architetto: il nome diventa un link
 *               lasciare "" per nascondere il campo nella pagina
 *               (descrizione: separare i paragrafi con una riga vuota)
 */
window.PROJECTS = [
  {
    slug: "moku-moku-key-omakase",
    titolo: "Moku Moku Bakery e Key Omakase",
    tipo: "commerciale",
    stato: "in-corso",
    foto: 0,
    anno: "",
    luogo: "",
    architetto: "",
    cliente: "",
    descrizione: ""
  },
  {
    slug: "arden-studio",
    titolo: "Arden Studio",
    tipo: "commerciale",
    stato: "consegnato",
    foto: 0,
    anno: "",
    luogo: "",
    architetto: "",
    cliente: "",
    descrizione: ""
  },
  {
    slug: "villa-bessen-basso",
    titolo: "Villa Bessen Basso",
    tipo: "residenziale",
    stato: "consegnato",
    foto: 6,
    copertina: 1,
    anno: "Consegna 2025",
    luogo: "Bessen Bas, Sauze di Cesana (TO)",
    architetto: "CoutanStudio Architetti",
    architettoUrl: "https://www.coutanstudio.eu/chi-siamo/",
    cliente: "Privato",
    descrizione: `Costruzione completa di una baita a Bessen Bas, nel comune di Sauze di Cesana, a partire dalle fondamenta.

Abbiamo realizzato l'intera struttura, tutti gli impianti, gli allacciamenti alla rete fognaria e gli interni, consegnando un'abitazione finita in ogni dettaglio, in pietra e legno come vuole la tradizione alpina.`
  },
  {
    slug: "villa-san-vito-torino",
    titolo: "Villa San Vito Torino",
    tipo: "residenziale",
    stato: "consegnato",
    foto: 10,
    copertina: 1,
    anno: "Consegna 2023",
    luogo: "Torino, collina di San Vito",
    architetto: "Alessandra Formato Architetto",
    cliente: "Privato",
    descrizione: `Ristrutturazione completa di una villa sulla collina torinese di San Vito, ripensata per accogliere una famiglia cresciuta da due a quattro persone.

L'intervento ha riguardato l'intero edificio: struttura, coperture, impianti e tutti gli interni sono stati rifatti, restituendo una casa nuova negli spazi e nelle prestazioni, immersa nel verde e affacciata sulla città.`
  },
  {
    slug: "ilmed",
    titolo: "Ilmed",
    tipo: "commerciale",
    stato: "in-corso",
    foto: 0,
    anno: "",
    luogo: "",
    architetto: "",
    cliente: "",
    descrizione: ""
  },
  {
    slug: "uffici-avigliana",
    titolo: "Uffici Avigliana",
    tipo: "commerciale",
    stato: "consegnato",
    foto: 12,
    copertina: 1,
    anno: "2024",
    luogo: "Avigliana (TO)",
    architetto: "",
    cliente: "",
    descrizione: `Realizzazione di una nuova sede direzionale ad Avigliana: un ambiente di lavoro pensato secondo le migliori pratiche per il benessere e la produttività del personale.

Il cuore del progetto è un ampio open space luminoso, con le postazioni affacciate sulle vetrate e una palette calda di grigi e verde oliva. Pareti vetrate delimitano sale riunioni e uffici senza sacrificare la luce naturale, mentre le phone booth offrono spazi raccolti per chiamate e lavoro concentrato.

Completano gli ambienti il guardaroba con armadietti personali, le pareti rivestite in doghe di legno, l'illuminazione integrata nei controsoffitti e il verde, che porta un tocco di natura negli spazi di lavoro.`
  },
  {
    slug: "alloggio-design-torino",
    titolo: "Alloggio Design Torino",
    tipo: "residenziale",
    stato: "consegnato",
    foto: 0,
    anno: "",
    luogo: "Torino",
    architetto: "",
    cliente: "",
    descrizione: ""
  },
  {
    slug: "cima-bosco",
    titolo: "Cima Bosco",
    tipo: "residenziale",
    stato: "in-corso",
    foto: 2,
    copertina: 1,
    anno: "Inizio 2026",
    luogo: "Sauze di Cesana (TO)",
    architetto: "CoutanStudio Architetti",
    architettoUrl: "https://www.coutanstudio.eu/chi-siamo/",
    cliente: "Privato",
    descrizione: `Trasformazione di un ex hotel in una residenza di lusso a Sauze di Cesana.

Il progetto prevede la realizzazione di 20 appartamenti privati, una SPA, il parcheggio auto e altri servizi dedicati ai residenti, in un edificio che unisce pietra e legno al paesaggio di montagna.`
  }
];

window.PROJECT_LABELS = {
  residenziale: "Residenziale",
  commerciale: "Commerciale",
  "in-corso": "In corso",
  consegnato: "Consegnato"
};

window.projectImg = function (p, n, thumb) {
  const num = String(n).padStart(2, "0");
  return "img/progetti/" + p.slug + "/" + (thumb ? "thumb/" : "") + num + ".jpg";
};

window.projectTags = function (p) {
  const L = window.PROJECT_LABELS;
  return '<span class="tag tag-tipo">' + L[p.tipo] + '</span>' +
    '<span class="tag tag-stato tag-' + p.stato + '">' +
    (p.stato === "in-corso" ? '<span class="tag-live"></span>' : "") + L[p.stato] + '</span>';
};

// Sfondo di riserva per i progetti ancora senza foto
window.PROJECT_FALLBACK = [
  "#3E4044,#4B4D52", "#393B3F,#45474C", "#414347,#4E5055", "#3B3D41,#484A4F",
  "#404246,#4C4E53", "#3A3C40,#46484D", "#3F4145,#4A4C51", "#3C3E42,#494B50"
];
window.projectBg = function (p, thumb) {
  if (p.foto > 0) return "url('" + window.projectImg(p, p.copertina || 1, thumb) + "')";
  const i = window.PROJECTS.indexOf(p) % window.PROJECT_FALLBACK.length;
  const c = window.PROJECT_FALLBACK[i].split(",");
  return "linear-gradient(135deg, " + c[0] + " 0%, " + c[1] + " 100%)";
};

// Etichetta per i progetti ancora senza foto
window.PHOTO_SOON = '<span class="photo-soon">' +
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
  '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/></svg>' +
  'Foto Coming Soon</span>';
