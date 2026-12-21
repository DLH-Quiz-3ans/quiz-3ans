/* =====================================================================
   CONFIGURATION DU QUIZ — c'est le seul fichier à modifier
   ===================================================================== */
const CONFIG = {

  // ---------- Textes ----------
  nomHotel: "Disneyland Hotel",
  titre: "Quiz anniversaire",
  sousTitre: "L'hôtel fête ses 3 ans ! Pour l'occasion, teste tes connaissances et tente ta chance à la tombola.",
  texteFin: "Merci d'avoir participé ! Garde bien ton ticket pour la tombola.",
  titreTicket: "L'hôtel fête ses 3 ans",
  dateTirage: "Tirage le 25/01/2026",   // affiché sur le ticket ("" pour masquer)

  // ---------- Enregistrement des participants ----------
  // Colle ici l'URL de l'Apps Script Google (voir GUIDE.md, étape 1).
  // Laisse vide pour tester : le quiz marche en "mode test" sans rien enregistrer.
  scriptUrl: "https://script.google.com/macros/s/AKfycbz0DtSUfDfEEXbQm2pbyFyLSzqLtmEeSCIcCw2PJtADkLs5c3yiD0k0moTiHyeNIMHa/exec",

  // ---------- Services (liste déroulante) ----------
  // Mets [] pour ne pas demander le service.
  services: ["Réception", "Direction", "Housekeeping", "Restauration", "Bar", "Maintenance", "Room Service", "Boutique", "Récréation", "Conciergerie", "Bagagerie", "Stewarding"],

  // ---------- Style ----------
  // Polices : n'importe quelle police Google Fonts (https://fonts.google.com)
  police: {
    lienGoogleFonts: "https://fonts.googleapis.com/css2?family=Cinzel:wght@500;700&family=EB+Garamond:wght@400;500;600&display=swap",
    titres: "Cinzel",        // la police de l'affiche
    texte: "EB Garamond",    // plus lisible pour les questions et réponses
  },
  couleurs: {
    principale: "#701d32",   // bordeaux de l'affiche : titres, boutons, ticket
    accent: "#d3b167",       // doré du logo : détails, numéro du ticket
    texte: "#4a1a24",
    fond: "#fff4e4",         // crème de l'affiche
    carte: "rgba(255, 249, 240, 0.92)", // fond des blocs de contenu
    bonne: "#3f7a4f",
    mauvaise: "#b03a3a",
  },
  images: {
    fond: "images/fond.jpg",               // motif de fond ("" pour une couleur unie)
    logo: "images/logo.png",               // logo en haut de la page ("" pour masquer)
    logoTicket: "images/logo-ticket.png",  // logo sur le ticket ("" pour écrire le nom de l'hôtel)
    ornement: "images/ornement.png",       // frise sous le titre ("" pour masquer)
  },

  // ---------- Questions ----------
  // "bonne" = numéro de la bonne réponse en partant de 0 (0 = 1re réponse, 1 = 2e, etc.)
  //           plusieurs bonnes réponses : bonne: [0, 2, 4]
  // "explication" = s'affiche après la réponse (facultatif)
  // "enigme" = texte affiché au-dessus de la question, en italique (facultatif)
  questions: [
    {
      question: "Combien de fois retrouve-t-on le château de la Belle au bois dormant dans la décoration du Lobby ?",
      choix: ["1 fois", "2 fois", "3 fois", "4 fois", "5 fois"],
      bonne: 4,
      explication: "5 fois : dans le lustre, sur la peinture au-dessus de la cheminée et sur deux médaillons visibles sur deux des bureaux présent dans le Lobby; et le dernier sur le miroir de l'entrée côté parcs.",
    },
    {
      question: "Quelle fleur, symbole de la royauté, retrouve-t-on plusieurs fois au sein de la rotonde ?",
      choix: ["La rose", "La fleur de lys", "Le lotus", "La marguerite"],
      bonne: 1,
      explication: "La fleur de lys, emblème de la monarchie française, apparaît à plusieurs endroits de la rotonde.",
    },
    {
      question: "Parmi ces histoires Disney, lesquelles sont liées au thème de l'hôtel ?",
      choix: ["Cendrillon", "Peter Pan", "Le Roi Lion", "Hercule", "Les Mondes de Ralph"],
      bonne: [0, 2, 4],   // plusieurs bonnes réponses : mets-les entre crochets
      explication: "Cendrillon n'est pas la seule histoire liée au thème royal de notre hôtel: Le Roi Lion et Le Monde de Ralph y ont aussi leur place ! En observant de près la décoration du lobby, vous découvrirez dans la bibliothèque les titres de nombreux comptes royaux Disney, ainsi qu'un tableau de la princesse Vanellope Von Schweetz, tout droit sortie du Monde de Ralph.",
    },
    {
      question: "De quelle princesse s'inspire le miroir orné d'un soleil que l'on retrouve dans les chambres ?",
      choix: [
        "Merida",
        "Aurore",
        "Raiponce",
        "Vaiana",
      ],
      bonne: 2,
      explication: "Le cadre du miroir s'inspire de la chevelure dorée de Raiponce; le soleil quant à lui représente le royaume de Corona.",
    },
    {
      question: "À partir de quel âge peut-on participer à Mon Rêve Royal ?",
      choix: [
        "3 ans",
        "4 ans",
        "5 ans",
        "6 ans",
      ],
      bonne: 0,
      explication: "",
    },
    {
      question: "Au Royal Banquet, une seule une princesse est représentée avec sa famille sur une tapisserie de la salle du Prologue. Laquelle ?",
      choix: [
        "Jasmine",
        "Mulan",
        "Ariel",
        "Merida",
      ],
      bonne: 3,
      explication: "",
    },
       {
      enigme: "Nous officions au sein de la grande bibliothèque de l'hôtel. Il nous arrive de donner rendez-vous à nos invités dans le lobby, afin de leur présenter quelques ouvrages dénichés au fil des rayonnages… et notre venue s'accompagne bien souvent d'une surprise royale.",
      question: "Qui sommes-nous ?",
      choix: [
        "Camille et Albert, de la Troupe Royale",
        "Margot et Léon, les Gardiens de la Bibliothèque",
        "Les Story Keepers",
        "Le Majordome et la Gouvernante du château",
      ],
      bonne: 0,
      explication: "Camille et Albert, de la Troupe Royale ! Ouvre l'œil dans le Lobby : leur passage réserve souvent une belle surprise.",
    },
  ],
};
