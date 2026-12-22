/**
 * Données de la rubrique « Dotation ACCOLADE »
 * --------------------------------------------
 * Une entrée = une association soutenue par Accolade.
 * Seules les entrées avec `published: true` sont affichées sur le site.
 * Logos dans /src/assets/imgs/dotations/ (240 px max, optimisés)
 */

/**
 * @typedef {Object} Logo
 * @property {string} src - Nom du fichier dans /assets/imgs/dotations/
 * @property {string} alt - Texte alternatif (ex : "Logo de l'association X")
 */

/**
 * @typedef {Object} Temoignage
 * @property {string} quote - Citation de l'association (sans guillemets)
 * @property {string} author - Prénom Nom de la personne
 * @property {string} [role] - Fonction dans l'association (présidente, trésorier…)
 */

/**
 * @typedef {Object} Dotation
 * @property {string} slug - Identifiant unique (sert d'ancre : /pages/dotation-accolade.html#slug)
 * @property {boolean} published - true pour afficher l'association sur le site
 * @property {string} name - Nom de l'association
 * @property {number} year - Année de la dotation
 * @property {string} [city] - Ville / territoire
 * @property {string} description - Présentation courte de l'association (1 à 2 phrases)
 * @property {Logo} [logo] - Logo de l'association
 * @property {string} [url] - Site internet de l'association (prioritaire pour le lien)
 * @property {string} [reseau] - Page réseau social (lien utilisé si pas de site)
 * @property {string[]} [realisations] - Ce que le don a permis de mener à bien (1 paragraphe par entrée)
 * @property {Temoignage} [temoignage] - Retour de l'association
 * @property {boolean} [dissoute] - true si l'association n'existe plus (message dédié à la place du témoignage)
 * @property {string} [note] - Note interne (non affichée)
 * @property {{nom: string, fonction?: string}} [representant] - Représentant·e qui porte la parole « Ce que le don a permis » (repli : nom de l'association)
 * @property {{numero: string, url: string, width?: number}} [rna] - Numéro RNA et lien vers la fiche sur repertoire-national-des-associations.fr.
 *   Le badge est chargé depuis https://www.repertoire-national-des-associations.fr/badge/{numero}.svg
 *   (173×28 en général → 124×20 affiché ; renseigner width si le badge est plus large, ex. 145 pour un n° Alsace-Moselle)
 */

/**
 * Pré-rempli depuis « DONS SYNTHESE.md » / dotation-accolade-associations.xlsx.
 * Tout reste en published: false tant que l'association n'a pas répondu ET autorisé la publication.
 * Les montants ne sont volontairement pas affichés sur le site.
 * Champs à compléter à réception : realisations, temoignage (et description si vide).
 */
/** @type {Dotation[]} */
const dotationsList = [

    // ---------- 2023 ----------
    {
        slug: "petits-debrouillards-grand-est",
        representant: {nom: "Laura Suffissais", fonction: "Directrice des Petits Débrouillards Grand Est"},
        rna: {numero: "W543001749", url: "https://www.repertoire-national-des-associations.fr/browse/54300-luneville/centres-de-loisirs-clubs-de-loisirs-multiples/W543001749/les-petits-debrouillards-grand-est"},
        published: true,
        name: "Les Petits Débrouillards Grand Est",
        year: 2023,
        city: "Lunéville",
        description: "Mouvement d'éducation populaire qui vise à permettre l'accès de tous aux connaissances scientifiques et techniques.",
        logo: {src: "petits-debrouillards-grand-est-logo.png", alt: "Logo des Petits Débrouillards"},
        url: "https://lespetitsdebrouillards.org/",
        reseau: "https://www.facebook.com/lespetitsdebrouillardsofficiel",
        realisations: [
            "Ce don a permis de soutenir le développement d'activités de culture scientifique auprès des jeunes, notamment dans les quartiers prioritaires, comme par exemple les Cités Débrouillardes prenant place en pieds d'immeubles pendant les vacances d'été.",
        ],
    },
    {
        slug: "un-toit-pour-les-migrants",
        representant: {nom: "Brigitte Delacourt", fonction: "Trésorière"},
        rna: {numero: "W543003755", url: "https://www.repertoire-national-des-associations.fr/browse/54000-nancy/aide-aux-refugies-et-aux-immigres-hors-defense-de-droits-fondamentaux/W543003755/un-toit-pour-les-migrants"},
        published: true,
        name: "Un Toit pour les Migrants",
        year: 2023,
        city: "Nancy",
        description: "Offrir un accueil digne aux personnes migrantes sur le secteur de Nancy, quelle que soit leur situation administrative.",
        logo: {src: "un-toit-pour-les-migrants-logo.png", alt: "Logo de l'association Un Toit pour les Migrants"},
        url: "https://www.un-toit-pour-les-migrants.com/",
        realisations: [
            "Arrivé en hiver, le don nous a permis d'aider 5 familles avec enfants à payer leurs factures d'énergie, sans ces aides plusieurs étaient menacées de coupure ou de baisse de fourniture d'électricité ce qui est particulièrement compliqué à vivre en cette période. Il faut rappeler que le titre de séjour conditionne les aides sociales, la possibilité d'avoir un logement social et l'autorisation de travailler…",
        ],
    },
    {
        slug: "trisomie-21-meurthe-et-moselle",
        representant: {nom: "Vincent Bradel", fonction: "Président de l'association"},
        rna: {numero: "W543002864", url: "https://www.repertoire-national-des-associations.fr/browse/54000-nancy/aide-sociale-aux-personnes-en-situation-de-handicap/W543002864/trisomie-21-meurthe-et-moselle-groupe-d-etude-pour-l-insertion-sociale-des-personnes-porteuses-d-une-trisomie-21"},
        published: true,
        name: "Trisomie 21 Meurthe-et-Moselle",
        year: 2023,
        city: "Nancy",
        description: "Promouvoir l'intégration des personnes avec trisomie 21 dans notre société.",
        logo: {src: "trisomie-21-meurthe-et-moselle-logo.png", alt: "Logo de Trisomie 21 Meurthe-et-Moselle"},
        url: "https://trisomie21metm.fr/",
        reseau: "https://www.facebook.com/p/Trisomie-21-Meurthe-et-Moselle-100064447942276/",
        realisations: [
            "Le don d’ACCOLADE nous a permis de soutenir une formation à l'auto-détermination lancée en 2022 notamment pour accompagner les candidats à un habitat inclusif, actuellement au stade du permis de construire.",
        ],
    },
    {
        slug: "alagh",
        rna: {numero: "W543003213", url: "https://www.repertoire-national-des-associations.fr/browse/54000-nancy/etablissements-et-services-pour-enfants-handicapes-etablissements-et-services-pour-adultes-handicapes-y-compris-les-cat-centres-d-aide-par-le-travail/W543003213/association-lorraine-d-aide-aux-personnes-gravement-handicapees-alagh"},
        published: true,
        name: "Association Lorraine d'Aide aux personnes Gravement Handicapées",
        year: 2023,
        city: "Nancy",
        description: "Assurer l’accompagnement de personnes en situation de handicap entraînant une restriction conséquente de leur autonomie ou occasionnant une dépendance importante.",
        logo: {src: "alagh-logo.svg", alt: "Logo de l'ALAGH, Association Lorraine d'Aide aux personnes Gravement Handicapées"},
        url: "https://alagh.fr/",
    },
    {
        slug: "basik-asso",
        representant: {nom: "Ambre Domprobst", fonction: "Régie Générale / Secrétariat"},
        rna: {numero: "W521006137", url: "https://www.repertoire-national-des-associations.fr/browse/52000-chaumont/chant-choral-musique/W521006137/ba-sik-asso"},
        published: true,
        name: "BASIK ASSO",
        year: 2023,
        city: "Chaumont",
        description: "Plus qu’un atelier, le Schmilblik est un espace d’expression, d’apprentissage, de liberté et d’échange. Chaque personne est invitée à partager ses connaissances autour d’une table et à apprendre dans un cadre bienveillant.",
        logo: {src: "basik-asso-logo.jpg", alt: "Logo du Schmilblick, atelier de BASIK ASSO"},
        url: "",
        reseau: "https://www.facebook.com/Schmilblikatelier/",
    },

    // ---------- 2024 ----------
    {
        slug: "cubi-production",
        representant: {nom: "Johanna", fonction: "Pour le Memô"},
        rna: {numero: "W543001655", url: "https://www.repertoire-national-des-associations.fr/browse/54320-maxeville/theatre-marionnettes-cirque-spectacles-de-variete/W543001655/cu-bi-production"},
        published: true,
        name: "CUBI PRODUCTION",
        year: 2024,
        city: "Maxéville",
        description: "Promotion, diffusion et formation dans le domaine du spectacle vivant.",
        logo: {src: "cubi-production-logo.png", alt: "Logo du Mémô, lieu de fabrique artistique de CUBI PRODUCTION"},
        url: "http://www.le-memo.com/",
        reseau: "https://www.facebook.com/lememo.fabrique",
        realisations: [
            "Fin 2024, Accolade a fait un don à l’association Cubi Production. Cubi Production est l’association qui gère le MEMÔ, un lieu de fabrique artistique.",
            "Le MEMÔ développe de nombreuses activités : école de cirque (près de 150 inscrits), Festival Michtô, résidences artistiques et actions culturelles auprès des habitants, notamment des quartiers prioritaires et des publics éloignés de la culture. En 2025, une procédure de régularisation urbanistique du chapiteau en bois et des cabanes a entraîné la fermeture du site au public pendant près d’un an. Certaines activités ont toutefois pu être maintenues et délocalisées : l’école de cirque toute l’année, les Quartiers d’été au plateau de Haye (juillet 2025), Mini Michtô (octobre 2025), résidences artistiques... Dans ce contexte, le don d’Accolade a contribué à préserver l’équilibre financier de l’association et à assurer la continuité de ses actions.",
        ],
    },
    {
        slug: "les-poolettes",
        representant: {nom: "Laetitia", fonction: "pour Les PoOlettes"},
        rna: {numero: "A2009SAB000004", width: 145, url: "https://www.repertoire-national-des-associations.fr/browse/57930-fenetrange/danse/A2009SAB000004/les-poolettes"},
        published: true,
        name: "Les Poolettes",
        year: 2024,
        city: "Fénétrange",
        description: "Sensibilisation au don d'organes, parce qu'« en parler, c'est agir ! ».",
        logo: {src: "les-poolettes-logo.jpg", alt: "Logo de l'association Les Poolettes"},
        url: "https://www.lespoolettes.fr/",
        realisations: [
            "Depuis plus de 15 ans, Les PoOlettes font connaître le don d'organes dans le Grand Est. Le don d'ACCOLADE les a aidées à poursuivre leurs actions de sensibilisation : stands d'information, conférences et témoignages auprès des lycéens et des élèves aides-soignants, distribution de rubans verts et organisation du GrÔ'Stival 7 à Maxéville, qui a réuni plus de 1 100 festivaliers en 2025. Un soutien concret à une cause qui sauve des vies.",
        ],
    },

    // ---------- 2026 ----------
    {
        slug: "la-passerelle-52",
        representant: {nom: "Céline Perret", fonction: "Présidente de la Passerelle 52"},
        rna: {numero: "W521000464", url: "https://www.repertoire-national-des-associations.fr/browse/52000-chaumont/aide-aux-personnes-en-danger-solitude-desespoir-soutien-psychologique-et-moral/W521000464/la-passerelle"},
        published: false,
        name: "La Passerelle 52",
        year: 2026,
        city: "Chaumont",
        description: "Lutte activement au quotidien contre l'isolement social des personnes majeures, et recrée des liens avec les acteurs sociaux, médico-sociaux et institutionnels ainsi qu'avec la société civile.",
        logo: {src: "la-passerelle-logo.png", alt: "Logo de l'association La Passerelle 52"},
        url: "https://lapasserelle52.fr/",
        reseau: "https://www.facebook.com/LaPasserelle52",
    },

    // ---------- Nouvelles dotations : année à confirmer ----------
    // Infos vérifiées sur le RNA (nom, ville, lien). TODO : compléter depuis le tableur
    // (année, présentation, site/réseau, contact, « Ce que le don a permis »), puis passer published: true.
    {
        slug: "equinoxe",
        rna: {numero: "W543003269", url: "https://www.repertoire-national-des-associations.fr/browse/54000-nancy/lutte-contre-les-discriminations/W543003269/equinoxe"},
        published: false,
        name: "Équinoxe",
        year: 2026,
        city: "Nancy",
        description: "Équinoxe est l'association généraliste LGBTI+ de Lorraine-Sud, fondée en janvier 2008 et basée à Nancy. Reconnue d'intérêt général, elle gère le Centre LGBTI+ de Lorraine-Sud.\n" +
            "- Accueil et écoute.\n" +
            "- Accompagnement social et juridique.\n" +
            "- Vie culturelle et conviviale.",
        logo: {src: "Logo-Equinoxe.png", alt: "Logo de l'association Équinoxe"},
        url: "https://equinoxe54.com/",
    },
    {
        slug: "imprimerie-batard",
        rna: {numero: "W543014204", url: "https://www.repertoire-national-des-associations.fr/browse/54000-nancy/diffusion-de-savoirs-societes-savantes-societes-academiques/W543014204/l-imprimerie-batard"},
        published: false,
        name: "L'Imprimerie Bâtard",
        year: 2026,
        city: "Nancy",
        description: "L’Imprimerie Bâtard est un atelier de typographie artisanale qui compose manuellement des textes en caractères plomb et bois, puis qui imprime sur presses sans électricité.*\n" +
            "Éditions diverses avariées · Projets sur commande et sous conditions · Leçons d'un jour et cours du soir.",
        logo: {src: "imprimerie-batard-logo.jpg", alt: "Logo de l'association L'Imprimerie Bâtard"},
        url: "https://www.facebook.com/limprimeriebatard/?locale=fr_FR",
    },
    {
        slug: "mirabellug",
        rna: {numero: "W543005085", url: "https://www.repertoire-national-des-associations.fr/browse/54136-bouxieres-aux-dames/reseaux-internet/W543005085/mirabellug"},
        published: false,
        name: "Mirabellug",
        year: 2026,
        city: "Bouxières-aux-Dames",
        description: "Groupe d’ Utilisateurs de Linux et de Logiciels Libres de la région de Nancy, association loi de 1901 à but non lucratif dont l’objectif est de partager des expériences autour des logiciels libres, de les promouvoir et les faire découvrir au plus grand nombre. Promotion des formats ouverts, qui contribue à l’interopérabilité des données.", // TODO : présentation (tableur)
        logo: {src: "logo_mirabellug.svg", alt: "Logo de l'association Mirabellug"},
        url: "https://mirabellug.org/",
    },

    /* MODÈLE DE FICHE COMPLÈTE (à titre d'exemple)
    {
        slug: "association-exemple",
        published: true,
        name: "Nom de l'association",
        year: 2025,
        city: "Nancy",
        description: "Présentation courte.",
        logo: {src: "association-exemple-logo.png", alt: "Logo de l'association"},
        url: "https://…",
        realisations: ["Ce que le don a permis de mener à bien."],
        temoignage: {quote: "Retour de l'association.", author: "Prénom Nom", role: "Présidente"},
    },
    */
];

export default dotationsList;
