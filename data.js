/* =========================================================
   CONTENUS MODIFIABLES DU PORTFOLIO
   Tout le texte des pages vient d'ici : pas besoin de toucher à index.html.

   Ajouter un projet : copier un bloc { id: ..., } dans PROJETS.
     Une nouvelle cassette apparaît dans le carton, et sa page est
     générée automatiquement (projet.html?id=...).
   Ajouter un article de veille : copier un bloc dans CONTENU.veille.articles
     (le plus récent en premier).
   ========================================================= */

const PROJETS = [
  {
    "id": "applifrais",
    "nom": "AppliFrais",
    "sous": "Notes de frais, React",
    "boitier": "#2c2c2c",
    "bande": "#2c6e8f",
    "type": "Projet scolaire, fil rouge de 2e année",
    "accroche": "Application web full stack de gestion des notes de frais des visiteurs médicaux du laboratoire GSB : saisie des frais du mois, scan des reçus, validation par la comptabilité et statistiques.",
    "tags": [
      "React",
      "Vite",
      "Node.js",
      "Express",
      "MongoDB Atlas",
      "Mongoose",
      "JWT",
      "Zod",
      "Supabase Storage",
      "Tesseract.js"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet scolaire : BTS SIO SLAM, 2e année"
      },
      {
        "label": "Contexte",
        "valeur": "GSB : notes de frais des visiteurs médicaux"
      },
      {
        "label": "Technologies",
        "valeur": "React, Express, MongoDB, Supabase"
      },
      {
        "label": "Période",
        "valeur": "Septembre au 26/11/2026"
      }
    ],
    "competences": [
      "Concevoir une solution",
      "Gérer les données",
      "Travailler en mode projet",
      "Mettre à disposition",
      "Cybersécurité"
    ],
    "captures": [
      {
        "image": "assets/captures/applifrais-tableau.webp",
        "legende": "Visiteur : tableau de bord et frais sur douze mois"
      },
      {
        "image": "assets/captures/applifrais-fiche.webp",
        "legende": "Visiteur : saisie des frais du mois"
      },
      {
        "image": "assets/captures/applifrais-comptable.webp",
        "legende": "Comptable : toutes les fiches, filtres et validation"
      },
      {
        "image": "assets/captures/applifrais-stats.webp",
        "legende": "Comptable : statistiques par type de frais"
      },
      {
        "image": "assets/captures/applifrais-login.webp",
        "legende": "Connexion et message d'erreur volontairement vague"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "Chaque mois, un visiteur médical engage des frais pour son travail : kilomètres, repas, nuits d'hôtel, péages ou taxis, que GSB doit lui rembourser. AppliFrais remplace ce suivi papier par une application en ligne.",
          "Le visiteur crée une fiche pour le mois, saisit ses frais forfaitisés (calculés automatiquement avec un barème, par exemple 0,62 € le kilomètre) et ses frais hors forfait, avec la photo du reçu. Un scan OCR lit le reçu et propose le montant. Le comptable consulte toutes les fiches, contrôle les reçus, valide les fiches clôturées et suit des statistiques.",
          "Le projet est construit en trois couches : une interface React (Vite), une API REST Node.js et Express, et une base MongoDB Atlas. Les reçus sont stockés dans Supabase Storage : j'ai choisi cette solution plutôt qu'AWS S3, dont l'offre gratuite était trop courte pour tenir jusqu'à mon examen."
        ],
        "cartes": []
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Fiche du mois",
            "texte": "Une seule fiche par visiteur et par mois, modifiable tant qu'elle est à l'état « Créée »."
          },
          {
            "titre": "Frais forfaitisés",
            "texte": "Le visiteur saisit des quantités, le montant est calculé avec le barème (km, repas, nuitée, forfait étape)."
          },
          {
            "titre": "Frais hors forfait",
            "texte": "Dépenses réelles saisies avec date, libellé et montant, et photo du reçu jointe."
          },
          {
            "titre": "Scan du reçu (OCR)",
            "texte": "Tesseract.js lit la photo du reçu et propose le montant automatiquement."
          },
          {
            "titre": "Validation comptable",
            "texte": "Le comptable ne peut valider qu'une fiche clôturée ; sinon l'API répond une erreur 409."
          },
          {
            "titre": "Statistiques",
            "texte": "Calculées directement par MongoDB avec un pipeline d'agrégation, par type de frais."
          }
        ]
      },
      {
        "titre": "Cycle de vie d'une fiche",
        "textes": [
          "L'état de la fiche décide de qui peut faire quoi. Chaque changement d'état est enregistré dans un historique (qui a fait quoi, et quand)."
        ],
        "cartes": [
          {
            "titre": "CR : Créée",
            "texte": "Le visiteur saisit et modifie ses frais."
          },
          {
            "titre": "CL : Clôturée",
            "texte": "La fiche est figée, en attente du comptable."
          },
          {
            "titre": "VA : Validée",
            "texte": "Le comptable a contrôlé et validé la fiche."
          },
          {
            "titre": "MP puis RB",
            "texte": "Mise en paiement puis remboursement, prévus en base et pris en compte dans les statistiques."
          }
        ]
      },
      {
        "titre": "Architecture",
        "textes": [],
        "cartes": [
          {
            "titre": "Interface",
            "texte": "React, Vite et React Router, sur le port 5173 : connexion, liste, détail, scan, statistiques."
          },
          {
            "titre": "API REST",
            "texte": "Express 5 sur le port 3000 : routes, middlewares, contrôleurs puis modèles, toujours dans cet ordre."
          },
          {
            "titre": "Données",
            "texte": "MongoDB Atlas avec Mongoose. Le total de la fiche est un champ virtuel recalculé à chaque lecture."
          },
          {
            "titre": "Stockage des reçus",
            "texte": "Supabase Storage (API compatible S3), bucket privé."
          }
        ]
      },
      {
        "titre": "Sécurité",
        "textes": [],
        "cartes": [
          {
            "titre": "Mots de passe",
            "texte": "Hachés avec bcrypt (coût 12), jamais stockés en clair."
          },
          {
            "titre": "Jeton JWT",
            "texte": "Exigé sur chaque route sauf la connexion, il expire au bout de 8 heures."
          },
          {
            "titre": "Rôles et propriété",
            "texte": "requireRole bloque les actions d'un autre rôle (403), et chaque fiche doit appartenir à l'utilisateur (protection IDOR)."
          },
          {
            "titre": "Validation et force brute",
            "texte": "Tout ce qui entre est validé avec Zod, et la connexion est limitée à 5 essais par quart d'heure."
          },
          {
            "titre": "Reçus protégés",
            "texte": "Accessibles seulement par un lien signé valable 5 minutes."
          },
          {
            "titre": "En-têtes et secrets",
            "texte": "Helmet, CORS limité au front, et accès rangés dans un fichier .env non publié."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "api rest en couches",
        "texte": "J'ai compris l'intérêt de séparer routes, middlewares, contrôleurs et modèles pour garder un code lisible et testable."
      },
      {
        "titre": "Sécurité dès le départ",
        "texte": "Penser aux rôles, à la propriété des données et aux tentatives de connexion avant même le premier écran."
      },
      {
        "titre": "Des choix argumentés",
        "texte": "Choisir Supabase plutôt que AWS pour des raisons concrètes de coût et de durée, et savoir l'expliquer."
      }
    ],
    "lien": ""
  },
  {
    "id": "gsb",
    "nom": "GSB",
    "sous": "Appli médicale, C#",
    "boitier": "#262626",
    "bande": "#b3261e",
    "type": "Projet scolaire, SLAM",
    "accroche": "Application Windows Forms en C# pour la gestion médicale (patients, ordonnances et médecins), construite en architecture MVC avec base de données MySQL.",
    "tags": [
      "C#",
      "MySQL",
      "Windows Forms",
      "Architecture MVC",
      "Visual Studio",
      "Docker"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet scolaire : BTS SIO SLAM"
      },
      {
        "label": "Contexte",
        "valeur": "GSB : Gestion du Secteur Biomédical"
      },
      {
        "label": "Technologies",
        "valeur": "C#, Windows Forms, MySQL, Docker"
      },
      {
        "label": "Période",
        "valeur": "15/04/2026 au 05/06/2026"
      }
    ],
    "competences": [
      "Répondre aux incidents",
      "Travailler en mode projet",
      "Mettre à disposition",
      "Organiser son développement",
      "Concevoir une solution",
      "Gérer les données"
    ],
    "captures": [
      {
        "image": "assets/captures/gsb-liste.webp",
        "legende": "Vue principale : Liste des patients"
      },
      {
        "image": "assets/captures/gsb-fiche.webp",
        "legende": "Fiche patient et ordonnances"
      },
      {
        "image": "assets/captures/gsb-modifier.webp",
        "legende": "Formulaire de modification"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "GSB est une application de bureau développée en C# avec Windows Forms dans le cadre des TPs BTS SIO. Elle simule un système de gestion médicale inspiré du secteur biomédical, permettant à un personnel hospitalier de gérer les patients, consulter leurs ordonnances et accéder aux informations des médecins référents.",
          "Le projet met en place une architecture MVC complète : les modèles (Patient, Medecin, Ordonnance, Medicament) gèrent les données, les contrôleurs centralisent la logique métier avec des requêtes paramétrées pour éviter les injections SQL, et les formulaires Windows Forms constituent la couche vue.",
          "La base de données MySQL a été montée via Docker avec un fichier SQL d'initialisation permettant un déploiement reproductible. Les transactions MySQL garantissent l'intégrité des données lors de la création d'une ordonnance multi-médicaments."
        ],
        "cartes": []
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Recherche et filtrage",
            "texte": "Recherche de patients par nom ou prénom, filtrage par allergie via ComboBox dynamique."
          },
          {
            "titre": "CRUD complet",
            "texte": "Création, lecture, modification et suppression des dossiers patients avec validations (numéro de sécu 13 caractères, champs obligatoires)."
          },
          {
            "titre": "Gestion des ordonnances",
            "texte": "Création d'ordonnances multi-médicaments avec quantités, intégrant des transactions MySQL pour l'atomicité des insertions."
          },
          {
            "titre": "Requêtes sécurisées",
            "texte": "Toutes les requêtes SQL utilisent des paramètres bindés (MySqlCommand) pour prévenir les injections SQL."
          }
        ]
      },
      {
        "titre": "Architecture MVC",
        "textes": [],
        "cartes": [
          {
            "titre": "Vue",
            "texte": "Windows Forms : PatientListForm, PatientDetailForm, OrdonnanceEditForm"
          },
          {
            "titre": "Contrôleur",
            "texte": "PatientController, AllergieController, logique métier et requêtes SQL"
          },
          {
            "titre": "Modèle",
            "texte": "Patient, Medecin, Ordonnance, Medicament, Prescription, Allergie"
          },
          {
            "titre": "Données",
            "texte": "MySQL 8.0 via Docker, DbConnexion.cs, MySqlConnector NuGet"
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "Architecture MVC",
        "texte": "Compris la séparation des responsabilités et son importance pour la maintenabilité du code."
      },
      {
        "titre": "Sécurité SQL",
        "texte": "Maîtrisé les requêtes paramétrées et les transactions pour garantir l'intégrité des données."
      },
      {
        "titre": "DevOps",
        "texte": "Premiers pas avec Docker pour monter un environnement MySQL reproductible et isolé."
      }
    ],
    "lien": ""
  },
  {
    "id": "tierlist",
    "nom": "Tier List Generator",
    "sous": "Générateur JS",
    "boitier": "#3b2f2a",
    "bande": "#d08a1e",
    "type": "Projet personnel, JavaScript",
    "accroche": "Clone de TierMaker.com construit from scratch en JavaScript vanilla. Drag & Drop HTML5 natif, upload d'images via FileReader, export canvas PNG et sauvegarde en localStorage.",
    "tags": [
      "JavaScript",
      "HTML5 Drag & Drop",
      "Canvas API",
      "LocalStorage",
      "FileReader"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet personnel"
      },
      {
        "label": "Démo live",
        "valeur": "zaynabnrbdddd.github.io/tierlist"
      },
      {
        "label": "Technologies",
        "valeur": "JS vanilla, Canvas 2D, FileReader, LocalStorage"
      },
      {
        "label": "Période",
        "valeur": "26/03/2026 au 30/03/2026"
      }
    ],
    "competences": [
      "Travailler en mode projet",
      "Concevoir une solution"
    ],
    "captures": [
      {
        "image": "assets/captures/tierlist-rempli.webp",
        "legende": "Interface principale : classement par tiers"
      },
      {
        "image": "assets/captures/tierlist-vide.webp",
        "legende": "Interface vide : tiers prêts à recevoir des images"
      },
      {
        "image": "assets/captures/tierlist-upload.webp",
        "legende": "Upload d'images : sélection multiple via FileReader"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "Tier List Generator est un clone fidèle de TierMaker.com, construit entièrement en JavaScript vanilla sans framework ni bibliothèque externe. Le principe : on importe des images, on les classe par glisser-déposer dans des rangées S, A, B, C, D et on exporte le résultat en image PNG.",
          "Ce projet a été l'occasion d'explorer en profondeur l'API Drag & Drop native du HTML5 : gestion des événements dragstart, dragover, drop, des zones de dépôt, des indicateurs visuels et du réordonnancement en temps réel. L'upload d'images utilise l'API FileReader pour convertir les fichiers locaux en Data URLs exploitables directement dans le navigateur.",
          "La sauvegarde en localStorage permet de retrouver son classement après fermeture de l'onglet. L'export repose sur Canvas 2D qui reconstruit l'interface en mémoire pour générer un PNG téléchargeable."
        ],
        "cartes": []
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Drag & Drop HTML5 natif",
            "texte": "Glisser-déposer entre rangées et zone de réserve, sans jQuery ni bibliothèque externe."
          },
          {
            "titre": "Upload d'images",
            "texte": "Import de fichiers locaux via FileReader API, conversion automatique en Data URL pour affichage immédiat."
          },
          {
            "titre": "Export canvas PNG",
            "texte": "Le classement complet est redessiné sur un Canvas 2D invisible et exporté en PNG téléchargeable."
          },
          {
            "titre": "Sauvegarde LocalStorage",
            "texte": "Le classement est persisté en localStorage et survit à la fermeture de l'onglet."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "DOM avancé",
        "texte": "Maîtrisé les événements DOM complexes : drag, drop, pointermove, sans abstraction jQuery."
      },
      {
        "titre": "apis navigateur",
        "texte": "Première utilisation combinée de FileReader, Canvas 2D et localStorage dans un seul projet."
      },
      {
        "titre": "Cloner pour apprendre",
        "texte": "Reproduire un outil existant est un excellent exercice : on comprend les choix techniques en les refaisant."
      }
    ],
    "lien": "https://zaynabnrbdddd.github.io/tierlist/"
  },
  {
    "id": "kuzco",
    "nom": "Filtre Kuzco",
    "sous": "Webcam et Canvas",
    "boitier": "#e8e1d3",
    "bande": "#2c4580",
    "type": "Projet scolaire, JavaScript",
    "accroche": "Filtre webcam temps réel avec détection faciale par MediaPipe Face Mesh (468 points). Applique des masques animés sur le visage, inspiré du lama Kuzco du film d'animation Disney.",
    "tags": [
      "JavaScript",
      "MediaPipe",
      "Canvas API",
      "Webcam",
      "Face Mesh",
      "Temps réel"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet scolaire : BTS SIO SLAM"
      },
      {
        "label": "Démo live",
        "valeur": "zaynabnrbdddd.github.io/filtre_lama"
      },
      {
        "label": "Technologies",
        "valeur": "JS vanilla, MediaPipe, Canvas 2D, WebRTC"
      },
      {
        "label": "Période",
        "valeur": "02/04/2026 au 06/04/2026"
      }
    ],
    "competences": [
      "Travailler en mode projet",
      "Concevoir une solution"
    ],
    "captures": [
      {
        "image": "assets/captures/kuzco-lama.webp",
        "legende": "Filtre Lama : détection faciale en temps réel"
      },
      {
        "image": "assets/captures/kuzco-kuzco.webp",
        "legende": "Filtre Kuzco : lama avec couronne"
      },
      {
        "image": "assets/captures/kuzco-loading.webp",
        "legende": "Écran de chargement MediaPipe"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "Filtre Kuzco est une application web qui utilise la caméra de l'utilisateur pour détecter les points caractéristiques du visage en temps réel et y superposer des masques animés, dans l'esprit des filtres Snapchat ou Instagram. Le nom est un clin d'oeil au personnage de Kuzco du film Kuzco, l'Empereur Mégalo transformé en lama.",
          "Le projet s'appuie sur MediaPipe Face Mesh, une bibliothèque de machine learning de Google qui détecte 468 points de repère sur le visage par image. Ces coordonnées sont utilisées pour positionner et orienter les éléments graphiques dessinés sur un canvas HTML5 superposé au flux vidéo, avec un effet miroir pour un résultat naturel.",
          "Un algorithme de lissage exponentiel (facteur 0,4) est appliqué aux coordonnées entre chaque frame pour éviter les tremblements et obtenir un rendu fluide. L'utilisateur peut basculer entre le filtre Lama, le filtre Kuzco ou désactiver l'effet via les boutons en bas d'écran."
        ],
        "cartes": []
      },
      {
        "titre": "Pipeline technique",
        "textes": [],
        "cartes": [
          {
            "titre": "Webcam",
            "texte": "WebRTC getUserMedia"
          },
          {
            "titre": "Analyse",
            "texte": "MediaPipe Face Mesh 468 pts"
          },
          {
            "titre": "Lissage",
            "texte": "Smoothing exp. 0,4"
          },
          {
            "titre": "Rendu",
            "texte": "Canvas 2D, effet miroir"
          },
          {
            "titre": "Sortie",
            "texte": "Affichage live temps réel"
          }
        ]
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "468 landmarks",
            "texte": "Chaque point du maillage facial est utilisé pour ancrer et orienter précisément les éléments graphiques."
          },
          {
            "titre": "2 filtres et mode off",
            "texte": "Filtre Lama, filtre Kuzco et mode sans filtre, sélectionnables en temps réel sans rechargement."
          },
          {
            "titre": "Effet miroir",
            "texte": "Vidéo et masques inversés horizontalement pour un rendu naturel et intuitif."
          },
          {
            "titre": "Multi-visages",
            "texte": "Support de jusqu'à 4 visages simultanément dans le champ de la caméra."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "ML embarqué",
        "texte": "Première utilisation d'un modèle de machine learning côté client, sans serveur ni API externe."
      },
      {
        "titre": "Canvas API",
        "texte": "Maîtrisé le dessin vectoriel dynamique, les transformations et la gestion frame par frame."
      },
      {
        "titre": "Performance",
        "texte": "Appris à optimiser un rendu temps réel : willReadFrequently, lissage, réduction des redraws."
      }
    ],
    "lien": "https://zaynabnrbdddd.github.io/filtre_lama/"
  },
  {
    "id": "raflesia",
    "nom": "Raflesia",
    "sous": "Appli botanique",
    "boitier": "#7d1f1a",
    "bande": "#3f6b3a",
    "type": "Projet personnel, en ligne",
    "accroche": "Application web pour apprendre à reconnaître 100 fleurs en jouant. On voyage d'île en île avec Raffi, une petite Rafflesia en 3D qui grandit avec le joueur, à travers des quiz visuels, un mode révision, un défi de série et un carnet d'expédition qui se remplit au fil des parties.",
    "tags": [
      "HTML",
      "CSS",
      "JavaScript (modules ES)",
      "JSON",
      "LocalStorage",
      "model-viewer (3D)",
      "GitHub Pages"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet personnel"
      },
      {
        "label": "Démo live",
        "valeur": "zaynabnrbdddd.github.io/Raflesia"
      },
      {
        "label": "Technologies",
        "valeur": "JS vanilla en modules, JSON, LocalStorage, 3D"
      },
      {
        "label": "Période",
        "valeur": "04/04/2026 à aujourd'hui"
      }
    ],
    "competences": [
      "Concevoir une solution",
      "Gérer les données",
      "Développer la présence en ligne",
      "Travailler en mode projet",
      "Mettre à disposition"
    ],
    "captures": [
      {
        "image": "assets/captures/raflesia-accueil.webp",
        "legende": "Accueil : niveau, fleurs maîtrisées, points, record et Raffi"
      },
      {
        "image": "assets/captures/raflesia-carte.webp",
        "legende": "La carte de l'expédition : 6 îles, une par milieu naturel"
      },
      {
        "image": "assets/captures/raflesia-ile.webp",
        "legende": "Une île en 3D, à faire tourner, avec ses modes de jeu"
      },
      {
        "image": "assets/captures/raflesia-reponse.webp",
        "legende": "Bonne réponse : points gagnés et anecdote sur la fleur"
      },
      {
        "image": "assets/captures/raflesia-carnet.webp",
        "legende": "Le carnet d'expédition : recherche, filtres et fiches"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "cartes": [],
        "textes": [
          "Raflesia est une application web d'apprentissage des fleurs par le jeu. Le nom vient de la Rafflesia arnoldii, la plus grande fleur du monde, qui sert aussi d'emblème à l'application. Cette nouvelle version reprend entièrement la première : on passe de 20 à 100 fleurs, et le jeu devient une véritable expédition.",
          "L'accueil est une carte où flottent six îles, une par grand milieu naturel : Le Bocage, La Garrigue, Les Cimes, Le Jardin d'Orient, Les Nouveaux Mondes et La Jungle de Sumatra. Chaque fleur appartient à une île, et les îles s'ouvrent à mesure que le joueur monte de niveau. En entrant sur une île, on découvre son diorama en 3D, ses fleurs et les modes de jeu limités à cette île.",
          "Raffi, la mascotte, accompagne le joueur : il grandit en cinq stades (Graine, Pousse, Bourgeon, Éclose, Rafflesia royale), réagit à chaque réponse et fait la fête aux résultats. Toute la progression est sauvegardée dans le navigateur, et l'application est en ligne sur GitHub Pages."
        ]
      },
      {
        "titre": "5 modes de jeu",
        "textes": [],
        "cartes": [
          {
            "titre": "Observation",
            "texte": "Une photo s'affiche : choisir le bon nom parmi 4 propositions."
          },
          {
            "titre": "Recherche",
            "texte": "L'inverse : un nom s'affiche, il faut retrouver la bonne photo parmi 4."
          },
          {
            "titre": "Révision",
            "texte": "Ne propose que les fleurs sur lesquelles le joueur s'est trompé ; une bonne réponse retire la fleur de la liste."
          },
          {
            "titre": "Challenge",
            "texte": "Questions en continu, la partie s'arrête à la première erreur. Le meilleur score est sauvegardé."
          },
          {
            "titre": "Carnet d'expédition",
            "texte": "Une page par île, avec recherche, filtres par famille et par saison, et fiche détaillée. Les fleurs jamais rencontrées restent verrouillées."
          }
        ]
      },
      {
        "titre": "Règles et progression",
        "textes": [
          "Une partie compte 10 questions (sauf en Challenge) et 3 vies. Après chaque réponse, la bonne fleur est toujours mise en évidence avec une anecdote, et l'on peut jouer entièrement au clavier (touches 1 à 4, puis Entrée)."
        ],
        "cartes": [
          {
            "titre": "Points",
            "texte": "10 points par bonne réponse, plus un bonus de 0, 5 ou 10 selon la difficulté de la fleur."
          },
          {
            "titre": "Maîtrise",
            "texte": "Une fleur est maîtrisée après 3 bonnes réponses, matérialisées par 3 pastilles sur sa fiche."
          },
          {
            "titre": "7 niveaux",
            "texte": "De Graine (0 point) à Explorateur de la Rafflesia (3 500 points). Chaque niveau peut ouvrir une nouvelle île et faire évoluer Raffi."
          },
          {
            "titre": "Sauvegarde",
            "texte": "Progression enregistrée en localStorage, lecture protégée : une sauvegarde abîmée ne fait jamais planter le jeu."
          }
        ]
      },
      {
        "titre": "Architecture",
        "textes": [
          "Aucun framework et aucune compilation : le projet s'ouvre tel quel. Le code est découpé en modules JavaScript (import / export), chacun avec une seule responsabilité, et app.js est le seul point d'entrée."
        ],
        "cartes": [
          {
            "titre": "Données",
            "texte": "Les 100 fleurs sont décrites dans fleurs.json (nom latin, famille, île, saisons, anecdote, difficulté, crédit photo), chargé avec fetch."
          },
          {
            "titre": "Moteur de quiz",
            "texte": "jeu.js tire 3 mauvaises propositions sans doublon et mélange les réponses avec l'algorithme de Fisher-Yates. Un seul objet garde tout l'état de la partie."
          },
          {
            "titre": "Univers 3D",
            "texte": "Raffi et les îles sont des modèles 3D affichés avec model-viewer. Si la 3D ne charge pas, une image prend le relais : la page ne casse jamais."
          },
          {
            "titre": "Robustesse",
            "texte": "Image absente remplacée par une illustration SVG, textes échappés avant affichage, double clic sur une réponse ignoré."
          },
          {
            "titre": "Accessibilité",
            "texte": "Navigation au clavier, focus visible, libellés ARIA, respect du réglage « réduire les animations » et mise en page responsive."
          },
          {
            "titre": "Droits d'auteur",
            "texte": "Photos issues de Wikimedia Commons sous licences libres, avec l'auteur et la licence affichés sur chaque fiche et dans une page de crédits."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "Découper son code",
        "texte": "Passer à des modules qui ont chacun un seul rôle a rendu le projet beaucoup plus simple à faire évoluer."
      },
      {
        "titre": "Prévoir les pannes",
        "texte": "Penser au cas où une image, la 3D ou la sauvegarde manque, pour que l'utilisateur ne voie jamais une page cassée."
      },
      {
        "titre": "Mettre en ligne",
        "texte": "Publier sur GitHub Pages avec des chemins relatifs, et gérer correctement les crédits des images."
      }
    ],
    "lien": "https://zaynabnrbdddd.github.io/Raflesia/"
  },
  {
    "id": "yadgar",
    "nom": "Yadgar",
    "sous": "Budget perso",
    "boitier": "#2f4a3a",
    "bande": "#d6a3a8",
    "type": "Projet personnel, Déployé",
    "accroche": "Application web de gestion de budget personnel. Dashboard interactif, suivi des dépenses et revenus, transactions récurrentes, catégories personnalisées et navigation mensuelle.",
    "tags": [
      "JavaScript",
      "Chart.js",
      "LocalStorage",
      "Responsive",
      "Dashboard",
      "GitHub Pages"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet personnel : déployé sur GitHub Pages"
      },
      {
        "label": "Démo live",
        "valeur": "zaynabnrbdddd.github.io/yadgar"
      },
      {
        "label": "Technologies",
        "valeur": "JS vanilla, Chart.js, LocalStorage, CSS Grid"
      },
      {
        "label": "Période",
        "valeur": "30/05/2026 au 01/06/2026"
      }
    ],
    "competences": [
      "Répondre aux incidents",
      "Travailler en mode projet",
      "Mettre à disposition",
      "Concevoir une solution",
      "Gérer les données"
    ],
    "captures": [
      {
        "image": "assets/captures/yadgar-dashboard.webp",
        "legende": "Dashboard : vue mensuelle avec revenus, dépenses et solde"
      },
      {
        "image": "assets/captures/yadgar-formulaire.webp",
        "legende": "Ajout d'une nouvelle dépense avec catégorie"
      },
      {
        "image": "assets/captures/yadgar-graphique.webp",
        "legende": "Répartition des dépenses par catégorie"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "Yadgar signifie souvenir en persan, un nom choisi pour une application qui garde trace de l'argent qui passe. C'est un outil de gestion budgétaire personnel complet, développé entièrement en JavaScript vanilla et hébergé sur GitHub Pages.",
          "L'application s'articule autour d'un dashboard mensuel : solde courant, total des revenus, total des dépenses, et un graphique circulaire Chart.js qui visualise la répartition par catégorie. La navigation entre les mois se fait via des flèches, et toutes les données sont persistées en localStorage.",
          "Les transactions récurrentes (loyer, abonnements, salaire) se paramètrent une fois et s'ajoutent automatiquement chaque mois. Les dépenses sont catégorisées pour permettre une analyse par poste."
        ],
        "cartes": []
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Dashboard mensuel",
            "texte": "Vue synthétique avec solde, revenus, dépenses et dernières transactions, navigation mois par mois."
          },
          {
            "titre": "Graphique Chart.js",
            "texte": "Visualisation circulaire de la répartition des dépenses par catégorie, mise à jour en temps réel."
          },
          {
            "titre": "Transactions récurrentes",
            "texte": "Définition de charges ou revenus fixes mensuels, appliqués automatiquement à chaque nouveau mois."
          },
          {
            "titre": "Catégories personnalisées",
            "texte": "Organisation des dépenses par catégorie avec filtrage et vue dédiée par poste de dépense."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "Modélisation",
        "texte": "Structurer et persister des données complexes en localStorage demande une vraie réflexion de modélisation."
      },
      {
        "titre": "Déploiement",
        "texte": "Premier projet déployé publiquement sur GitHub Pages, comprendre Git m'a été utile."
      },
      {
        "titre": "Utilité réelle",
        "texte": "Construire un outil que j'utilise moi-même au quotidien change la façon dont on gère les bugs."
      }
    ],
    "lien": "https://zaynabnrbdddd.github.io/yadgar/"
  },
  {
    "id": "leadadmin",
    "nom": "LeadAdmin",
    "sous": "Inventaire numérique",
    "boitier": "#1f2b45",
    "bande": "#c9a227",
    "type": "Projet personnel",
    "accroche": "Gestionnaire d'inventaire de ressources numériques avec authentification par rôle, tableau de bord filtrable et export CSV. Conçu dans le contexte des outils utilisés en alternance chez NAALI.",
    "tags": [
      "JavaScript",
      "LocalStorage",
      "Auth par rôle",
      "Export CSV",
      "Dashboard",
      "Responsive"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet personnel"
      },
      {
        "label": "Période",
        "valeur": "05/05/2026 au 20/05/2026"
      },
      {
        "label": "Technologies",
        "valeur": "JS vanilla, LocalStorage, CSV, Auth"
      }
    ],
    "competences": [
      "Gérer le patrimoine",
      "Travailler en mode projet",
      "Concevoir une solution",
      "Développer la présence en ligne"
    ],
    "captures": [
      {
        "image": "assets/captures/leadadmin-dashboard.webp",
        "legende": "Vue d'ensemble : statistiques et ressources à surveiller"
      },
      {
        "image": "assets/captures/leadadmin-login.webp",
        "legende": "Authentification : accès admin ou utilisateur"
      },
      {
        "image": "assets/captures/leadadmin-inventaire.webp",
        "legende": "Inventaire filtrable : ressources NAALI et personnelles"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "textes": [
          "LeadAdmin est un gestionnaire d'inventaire de ressources numériques (logiciels, licences, comptes en ligne, abonnements), conçu pour répondre à la compétence Gérer le patrimoine informatique du référentiel BTS SIO.",
          "L'application propose un système d'authentification par rôle : un compte administrateur peut ajouter, modifier et supprimer des ressources, tandis qu'un utilisateur standard consulte l'inventaire sans pouvoir le modifier. Les ressources sont filtrables par catégorie, statut, contexte et niveau d'accès.",
          "Le contexte simulé est directement ancré dans mon alternance : les outils référencés sont Gorgias, Yuma AI, HubSpot, Shopify, Shippingbo et Stay AI, les plateformes réellement utilisées chez NAALI."
        ],
        "cartes": []
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Auth par rôle",
            "texte": "Compte administrateur (accès complet) et utilisateur standard (lecture seule), interface adaptée automatiquement."
          },
          {
            "titre": "Inventaire filtrable",
            "texte": "Filtres dynamiques par catégorie, statut, contexte et niveau d'accès."
          },
          {
            "titre": "Dashboard analytique",
            "texte": "Total ressources, actives, expirées, outils alternance, avec graphiques par catégorie et niveau d'accès."
          },
          {
            "titre": "Export CSV",
            "texte": "Export de l'inventaire complet ou filtré, compatible Excel et Google Sheets."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "Auth côté client",
        "texte": "Implémenter une auth par rôle sans backend m'a appris les limites du localStorage et les bonnes pratiques."
      },
      {
        "titre": "Patrimoine IT",
        "texte": "Mieux comprendre ce que signifie gérer le patrimoine informatique d'une PME, un vrai besoin métier."
      },
      {
        "titre": "Export CSV",
        "texte": "Générer un CSV proprement depuis JavaScript : formatage, encodage UTF-8 et déclenchement du téléchargement."
      }
    ],
    "lien": ""
  },
  {
    "id": "tribune",
    "nom": "Tribune",
    "sous": "Coach d'éloquence",
    "boitier": "#1a1416",
    "bande": "#7a1f35",
    "type": "Projet personnel, full stack",
    "accroche": "Application web pour s'entraîner seule à la prise de parole en public : on choisit un sujet, on parle devant le micro, et Tribune transcrit le discours en direct, l'analyse, donne une note sur 100 avec trois conseils, puis suit la progression d'une séance à l'autre.",
    "tags": [
      "JavaScript",
      "Node.js",
      "Express",
      "MySQL",
      "Docker",
      "JWT",
      "bcrypt",
      "Web Speech API",
      "Web Audio API",
      "Chart.js"
    ],
    "infos": [
      {
        "label": "Type",
        "valeur": "Projet personnel : préparation d'un concours d'éloquence"
      },
      {
        "label": "Code source",
        "valeur": "github.com/ZaynabNrbdddd/tribune"
      },
      {
        "label": "Technologies",
        "valeur": "Express, MySQL (Docker), Web Speech API, Chart.js"
      },
      {
        "label": "Période",
        "valeur": "Décembre 2026"
      }
    ],
    "competences": [
      "Concevoir une solution",
      "Gérer les données",
      "Cybersécurité",
      "Travailler en mode projet",
      "Organiser son développement"
    ],
    "captures": [
      {
        "image": "assets/captures/tribune-accueil.webp",
        "legende": "Accueil : nouvelle session, banque de sujets et dernière note"
      },
      {
        "image": "assets/captures/tribune-sujets.webp",
        "legende": "Banque de 30 sujets, filtres par thème et tirage au sort"
      },
      {
        "image": "assets/captures/tribune-rapport.webp",
        "legende": "Rapport : note sur 100, 5 critères et 3 conseils"
      },
      {
        "image": "assets/captures/tribune-rapport-detail.webp",
        "legende": "Évolution du débit, réécoute et transcription"
      },
      {
        "image": "assets/captures/tribune-historique.webp",
        "legende": "Historique et courbe de progression"
      }
    ],
    "sections": [
      {
        "titre": "Description",
        "cartes": [],
        "textes": [
          "Je prépare un concours d'éloquence à Lyon et je voulais un outil qui m'aide vraiment à m'entraîner. Tribune est né de ce besoin : une application où l'on choisit un sujet, on règle une durée et un temps de préparation, puis on prend la parole devant le micro.",
          "Pendant la prise de parole, le navigateur transcrit le discours en direct et suit le niveau sonore. À la fin, Tribune calcule le débit, repère les tics de langage et les pauses longues, mesure la richesse du vocabulaire et le respect du temps. Il en tire une note sur 100 et trois conseils personnalisés, rédigés à partir des vrais chiffres de la séance.",
          "Chaque séance est enregistrée : on peut se réécouter, relire sa transcription avec les tics mis en évidence, et suivre sa progression sur un graphique. L'application repose sur une API Node.js / Express et une base MySQL lancée avec Docker."
        ]
      },
      {
        "titre": "Fonctionnalités",
        "textes": [],
        "cartes": [
          {
            "titre": "Comptes sécurisés",
            "texte": "Inscription et connexion, mots de passe hachés avec bcrypt, jeton JWT rangé dans un cookie httpOnly."
          },
          {
            "titre": "Banque de sujets",
            "texte": "30 sujets publics classés par thème, tirage au sort, et possibilité d'ajouter ses propres sujets."
          },
          {
            "titre": "Transcription en direct",
            "texte": "La Web Speech API transcrit le discours en français pendant que l'on parle."
          },
          {
            "titre": "Analyse du signal audio",
            "texte": "La Web Audio API affiche le niveau sonore et détecte les silences de plus d'une seconde ; MediaRecorder enregistre la séance."
          },
          {
            "titre": "Note et conseils",
            "texte": "Une note sur 100 répartie sur 5 critères, et 3 conseils générés à partir des critères les moins bien notés."
          },
          {
            "titre": "Progression",
            "texte": "Historique des séances et graphiques Chart.js : évolution du débit pendant la séance, et du score, du débit et des tics dans le temps."
          }
        ]
      },
      {
        "titre": "Calcul de la note",
        "textes": [
          "La note est calculée dans le navigateur puis enregistrée en base avec le détail de chaque critère."
        ],
        "cartes": [
          {
            "titre": "Débit : 25 points",
            "texte": "Zone idéale entre 120 et 160 mots par minute, avec une pénalité qui augmente en dehors."
          },
          {
            "titre": "Tics de langage : 25 points",
            "texte": "Nombre total de tics repérés dans la transcription, à partir d'une liste configurable."
          },
          {
            "titre": "Respect du temps : 20 points",
            "texte": "Écart entre la durée réelle et la durée choisie."
          },
          {
            "titre": "Vocabulaire : 15 points",
            "texte": "Part de mots différents parmi les mots prononcés, sans compter les mots vides."
          },
          {
            "titre": "Fluidité : 15 points",
            "texte": "Nombre de pauses longues détectées dans le signal audio."
          }
        ]
      },
      {
        "titre": "Architecture et sécurité",
        "textes": [],
        "cartes": [
          {
            "titre": "Interface",
            "texte": "HTML, CSS et JavaScript sans framework, découpé en fichiers : reconnaissance vocale, analyse audio, analyse du texte, rapport, historique."
          },
          {
            "titre": "API REST",
            "texte": "Express : routes, middlewares, contrôleurs puis modèles, pour l'authentification, les sujets et les séances."
          },
          {
            "titre": "Base de données",
            "texte": "MySQL 8 dans Docker : utilisateurs, sujets, séances, analyses et tics détectés."
          },
          {
            "titre": "Requêtes préparées",
            "texte": "Toutes les requêtes SQL passent par des paramètres, contre les injections."
          },
          {
            "titre": "Données protégées",
            "texte": "Chaque route vérifie que la séance appartient bien à l'utilisateur connecté, y compris pour écouter un fichier audio."
          },
          {
            "titre": "Limites et contrôles",
            "texte": "Connexion limitée à 10 essais par quart d'heure, type et taille des fichiers audio vérifiés à l'envoi."
          }
        ]
      }
    ],
    "bilan": [
      {
        "titre": "Partir de mon besoin",
        "texte": "Construire l'outil dont j'avais besoin pour mon concours m'a obligée à réfléchir à ce qui aide vraiment à progresser."
      },
      {
        "titre": "Les limites du navigateur",
        "texte": "La reconnaissance vocale efface les « euh » : j'ai compensé en analysant les silences dans le signal audio."
      },
      {
        "titre": "Sécurité de bout en bout",
        "texte": "Cookie httpOnly, bcrypt, requêtes préparées et contrôle du propriétaire sur chaque donnée."
      }
    ],
    "lien": "https://github.com/ZaynabNrbdddd/tribune",
    "lienTexte": "VOIR LE CODE SUR GITHUB"
  }
];

const CONTENU = {
  "about": {
    "accroche": "BTS SIO, option SLAM, promotion 2025 à 2027",
    "presentation": [
      "Issue d'une formation en IMEP orientée webdesign, j'ai progressivement développé un fort intérêt pour le développement web. La découverte du code m'a naturellement conduite vers un BTS SIO pour approfondir mes compétences techniques."
    ],
    "passeport": [
      [
        "Nom",
        "NOUR EBAD"
      ],
      [
        "Prénom",
        "Zaynab"
      ],
      [
        "Formation",
        "BTS SIO, option SLAM"
      ],
      [
        "Établissement",
        "NEXA DIGITAL SCHOOL"
      ],
      [
        "Alternance",
        "NAALI, Lyon"
      ],
      [
        "Promotion",
        "2025 à 2027"
      ],
      [
        "Ville",
        "Lyon, France"
      ]
    ],
    "parcours": [
      {
        "quand": "Avant 2025",
        "titre": "Formation IMEP",
        "texte": "Formation orientée webdesign, où j'ai découvert le code et le développement web."
      },
      {
        "quand": "Depuis 2025",
        "titre": "BTS SIO, option SLAM",
        "texte": "BTS Services Informatiques aux Organisations à NEXA DIGITAL SCHOOL, promotion 2025 à 2027."
      },
      {
        "quand": "Depuis sept. 2025",
        "titre": "Alternance chez NAALI",
        "texte": "Service client : développement et maintenance d'agents IA, reporting KPI, puis extension au marketing et au B2B."
      }
    ],
    "langages": [
      "HTML",
      "CSS",
      "C#",
      "JavaScript"
    ],
    "langues": [],
    "interets": []
  },
  "entreprise": {
    "nom": "NAALI",
    "fiche": [
      [
        "Activité",
        "Compléments alimentaires au safran"
      ],
      [
        "Secteur",
        "E-commerce et santé naturelle"
      ],
      [
        "Taille",
        "PME d'environ 30 salariés"
      ],
      [
        "Création",
        "Depuis 2020, à Lyon"
      ],
      [
        "Clients",
        "Particuliers (B2C), pharmacies et professionnels de santé (B2B)"
      ]
    ],
    "site": "https://www.naali.fr",
    "presentation": "NAALI est une PME d'une trentaine de salariés spécialisée dans la vente de compléments alimentaires à base de safran, s'adressant aussi bien aux particuliers (B2C) qu'aux professionnels de santé et pharmacies (B2B). Intégrée au service client dès mon arrivée, ma mission principale a consisté à développer et maintenir une intelligence artificielle dédiée à ce service.",
    "poste": "Alternante au service client, depuis septembre 2025",
    "missions": [
      {
        "titre": "Développement de l'IA service client",
        "texte": "Conception et développement d'un agent IA low-code (Yuma AI et Gorgias) destiné à répondre automatiquement aux demandes du service client. Création des flux de réponses, paramétrage et mise en production progressive."
      },
      {
        "titre": "Maintenance et vérification des agents IA",
        "texte": "Suivi des tickets clients, vérification du bon fonctionnement des agents IA et correction des bugs. Maintien de la continuité de service."
      },
      {
        "titre": "Création de nouvelles solutions IA",
        "texte": "Conception de solutions pour optimiser les performances de l'IA et améliorer la satisfaction client. Développement itératif basé sur les retours terrain."
      },
      {
        "titre": "Analyse des performances et reporting",
        "texte": "Analyse hebdomadaire et mensuelle des statistiques IA. Production de rapports détaillés à destination du management."
      },
      {
        "titre": "Extension du périmètre IA",
        "texte": "Extension de l'IA au marketing et au community management. En cours : automatisation du service commercial pour les pharmacies partenaires (B2B)."
      },
      {
        "titre": "Participation à la création d'un CRM interne",
        "texte": "Projet en cours de construction : un CRM propre à NAALI pour relier tous les services de l'entreprise et ne plus dépendre de plusieurs outils séparés. J'interviens en appui de l'équipe sur ce projet."
      }
    ],
    "outils": [
      {
        "groupe": "Développement",
        "liste": [
          "VS Code",
          "Git et GitHub",
          "API REST et webhooks",
          "JSON",
          "Postman"
        ]
      },
      {
        "groupe": "IA et automatisation",
        "liste": [
          "Yuma AI",
          "Gorgias",
          "Claude et connecteurs MCP"
        ]
      },
      {
        "groupe": "Plateformes métier",
        "liste": [
          "HubSpot (CRM)",
          "Shopify",
          "Shippingbo",
          "Stay AI"
        ]
      }
    ],
    "competences": [
      "Répondre aux incidents et aux demandes d'assistance",
      "Mettre à disposition des utilisateurs un service informatique",
      "Assurer la maintenance corrective ou évolutive d'une solution",
      "Organiser son développement professionnel"
    ]
  },
  "veille": {
    "methode": "La veille technologique consiste à surveiller activement les évolutions du secteur informatique. Je la pratique deux à trois fois par semaine : je suis abonnée aux newsletters des plateformes que j'utilise au quotidien chez NAALI (Yuma AI, Gorgias, HubSpot), et j'utilise un flux RSS via Feedly pour les blogs et sources secondaires, pour ne pas polluer ma boîte mail.",
    "articles": [
      {
        "date": "25 novembre 2026",
        "rubrique": "Yuma AI",
        "titre": "Yuma AI lance Deep Search pour interroger ses tickets en langage naturel",
        "resume": "Une nouvelle fonction de la plateforme que j'utilise chez NAALI : on pose une question en français courant et Yuma répond en s'appuyant sur l'historique des tickets, avec ses sources. Pour mes rapports mensuels, c'est un moyen rapide de repérer les vraies raisons de contact des clients.",
        "source": "Yuma AI",
        "lien": "https://www.yuma.ai/blogs/yuma-ai-releases-deep-search-a-new-way-to-talk-to-your-tickets-and-uncover-your-customer-voice",
        "analyse": "L'article présente Deep Search, une recherche en langage naturel dans tout l'historique des tickets, qui cite les tickets sur lesquels elle s'appuie. Ce qui m'a intéressée, c'est le changement de rôle de l'IA : elle ne sert plus seulement à répondre aux clients, elle aide aussi à les comprendre. Le point de vigilance, c'est que la réponse dépend de la qualité des tickets : il faut donc toujours vérifier les sources citées avant de s'en servir.",
        "apport": "Pour mes rapports mensuels, je repérais les motifs de contact en lisant et en classant les tickets à la main. Avec Deep Search, je peux poser directement la question (par exemple « pourquoi les clients ont-ils contacté le service ce mois-ci ? »), puis contrôler les tickets cités avant de reporter un chiffre à la direction. Je gagne du temps sans perdre en fiabilité.",
        "lie": {
          "texte": "Mission chez NAALI : analyse des performances et reporting"
        }
      },
      {
        "date": "23 novembre 2026",
        "rubrique": "Gorgias, MCP",
        "titre": "Le serveur MCP de Gorgias : brancher Claude ou ChatGPT à son helpdesk",
        "resume": "Gorgias propose son propre serveur MCP, qui laisse un assistant IA lire et modifier le helpdesk avec les droits de la personne connectée. Comme je connecte déjà nos outils à Claude chez NAALI, cet article m'a aidée à comprendre ce que l'IA pourrait faire, et surtout ses limites.",
        "source": "eesel AI",
        "lien": "https://www.eesel.ai/blog/gorgias-mcp-server",
        "analyse": "Le MCP est un protocole qui permet de brancher un assistant IA sur un logiciel de façon standard. L'article explique que le serveur MCP de Gorgias agit avec les droits de la personne connectée : l'IA peut chercher un ticket, répondre ou ajouter une étiquette, mais pas plus que l'utilisateur lui-même. L'article est clair sur les possibilités, mais aussi sur les risques : une IA qui peut modifier le helpdesk doit être encadrée.",
        "apport": "Je connecte déjà nos outils à Claude chez NAALI. Cet article m'a aidée à mieux définir ce que l'on peut confier à l'IA et ce qui doit rester validé par un humain, et à vérifier les droits d'accès avant d'activer une connexion. C'est aussi un bon exemple de sécurité appliquée : le principe du moindre privilège vu en cours.",
        "lie": {
          "texte": "Missions chez NAALI : création de nouvelles solutions IA, maintenance des agents IA"
        }
      },
      {
        "date": "17 novembre 2026",
        "rubrique": "CX, Tendances",
        "titre": "Zendesk CX Trends 2027 : l'ère de la gestion de l'IA",
        "resume": "Le rapport annuel de Zendesk explique que les entreprises vont devoir gérer l'IA comme une équipe à part entière, et non plus comme un simple outil. C'est exactement ce que je vis au quotidien en pilotant et en vérifiant les agents IA du service client.",
        "source": "Zendesk",
        "lien": "https://www.zendesk.com/cxtrends/",
        "analyse": "Le rapport annonce que l'IA ne doit plus être vue comme un simple outil, mais comme une équipe à part entière : il faut la former, la surveiller et mesurer ses résultats comme ceux d'un collaborateur. Zendesk vend lui-même des solutions d'IA, donc je lis ses chiffres avec du recul, mais la tendance correspond à ce que j'observe sur le terrain.",
        "apport": "Ce rapport m'a confortée dans ma façon de travailler : relire régulièrement les réponses des agents IA, corriger leurs erreurs et suivre leurs indicateurs. Il m'a aussi donné des arguments pour expliquer pourquoi ce temps de supervision est nécessaire, et pas une perte de temps.",
        "lie": {
          "texte": "Mission chez NAALI : maintenance et vérification des agents IA"
        }
      },
      {
        "date": "10 novembre 2026",
        "rubrique": "Satisfaction, KPI",
        "titre": "Les indicateurs du service client qui comptent : CSAT, NPS, CES et FCR",
        "resume": "Un rappel clair des quatre grands indicateurs de satisfaction et de ce que chacun mesure vraiment. Je m'en sers pour compléter mes reportings et pour choisir quoi suivre côté B2B, où nous n'avions pas encore de mesure formalisée.",
        "source": "Decagon",
        "lien": "https://decagon.ai/blog/customer-service-metrics",
        "analyse": "L'article distingue quatre indicateurs : le CSAT (satisfaction après un échange), le NPS (envie de recommander la marque), le CES (effort fourni par le client pour obtenir une réponse) et le FCR (demandes résolues dès le premier contact). Son idée principale : aucun indicateur ne suffit seul, il faut en croiser plusieurs pour avoir une vraie image du service.",
        "apport": "Je m'en sers pour rendre mes reportings plus complets et pour mieux mesurer l'efficacité des agents IA, au-delà du simple nombre de tickets traités. Il m'a aussi servi de base pour réfléchir aux indicateurs à suivre côté B2B, avec les pharmacies, où nous n'avions pas encore de mesure formalisée.",
        "lie": {
          "texte": "Missions chez NAALI : reporting et extension de l'IA au B2B"
        }
      },
      {
        "date": "8 novembre 2026",
        "rubrique": "Agents IA, Dev",
        "titre": "Quelle IA pour coder en novembre 2026 ?",
        "resume": "Un comparatif à jour des modèles et des outils pour programmer, des assistants dans l'éditeur aux agents autonomes. En tant que future développeuse, ça m'aide à choisir mes outils et à comprendre comment le métier évolue vers plus de pilotage et de relecture.",
        "source": "Tech Insider",
        "lien": "https://tech-insider.org/fr/?p=8325",
        "analyse": "Le comparatif oppose les assistants intégrés à l'éditeur, qui proposent du code pendant qu'on écrit, et les agents autonomes, capables de réaliser une tâche entière. Il montre que le métier de développeur évolue : on écrit moins chaque ligne soi-même, et on passe plus de temps à décrire le besoin, à relire et à tester.",
        "apport": "Sur mes projets personnels et scolaires, l'article m'aide à choisir l'outil adapté à chaque tâche. Surtout, il me rappelle une règle que je m'impose : je dois comprendre et savoir expliquer chaque partie de mon code, ce qui est indispensable pour l'oral du BTS comme en entreprise.",
        "lie": {
          "texte": "Projet Tribune, coach d'éloquence",
          "lien": "projet.html?id=tribune"
        }
      },
      {
        "date": "25 novembre 2026",
        "rubrique": "E-commerce, IA",
        "titre": "Commerce agentique : quels enjeux pour les enseignes avant le Black Friday 2026 ?",
        "resume": "L'article fait le point sur la place de l'IA dans le commerce en ligne au moment du plus gros pic de l'année. NAALI étant un site e-commerce, c'est la période où le service client est le plus sollicité, donc celle où nos agents IA doivent être les plus fiables.",
        "source": "Cegid",
        "lien": "https://www.cegid.com/fr/blog/commerce-agentique-tendances-black-friday-2026/",
        "analyse": "L'article explique que des agents IA commencent à comparer et à acheter à la place des clients, et que le Black Friday, le plus gros pic de l'année, devient un test grandeur nature pour ces outils. Il insiste sur un point : plus l'IA prend de place, plus une erreur coûte cher en image et en ventes.",
        "apport": "NAALI est un site e-commerce : le Black Friday est la période où le service client reçoit le plus de demandes. L'article m'a poussée à anticiper : vérifier avant le pic les réponses de nos agents IA sur les questions les plus fréquentes (livraison, suivi de commande, promotions) et prévoir plus de surveillance pendant cette période.",
        "lie": {
          "texte": "Mission chez NAALI : développement de l'IA service client"
        }
      }
    ]
  },
  "competences": {
    "intro": "Ce relevé reprend les compétences du référentiel du BTS SIO et les réalisations qui les prouvent. Mon CV et mon tableau de synthèse E5 sont consultables juste en dessous.",
    "referentiel": [
      {
        "bloc": "Bloc 1 : Support et mise à disposition de services informatiques",
        "lignes": [
          [
            "Gérer le patrimoine informatique",
            "LeadAdmin : inventaire et gestion des ressources numériques",
            "En cours"
          ],
          [
            "Répondre aux incidents et aux demandes d'assistance",
            "Maintenance des agents IA chez NAALI",
            "Opérationnel"
          ],
          [
            "Développer la présence en ligne de l'organisation",
            "Raflesia, extension IA marketing NAALI",
            "Opérationnel"
          ],
          [
            "Travailler en mode projet",
            "GSB, Tier List, Filtre Kuzco, agent IA NAALI",
            "Opérationnel"
          ],
          [
            "Mettre à disposition des utilisateurs un service informatique",
            "GSB, agent IA service client NAALI, LeadAdmin",
            "Opérationnel"
          ],
          [
            "Organiser son développement professionnel",
            "Reporting KPI NAALI, veille technologique",
            "Opérationnel"
          ]
        ]
      },
      {
        "bloc": "Bloc 2 : Option SLAM, solutions logicielles et applications métiers",
        "lignes": [
          [
            "Concevoir et développer une solution applicative",
            "AppliFrais, Tribune, GSB, Tier List, Filtre Kuzco, Raflesia, Yadgar, LeadAdmin",
            "Opérationnel"
          ],
          [
            "Assurer la maintenance corrective ou évolutive d'une solution",
            "Maintenance des agents IA NAALI",
            "Opérationnel"
          ],
          [
            "Gérer les données",
            "AppliFrais : MongoDB, agrégations ; Tribune et GSB : MySQL, requêtes préparées",
            "Opérationnel"
          ]
        ]
      }
    ],
    "documents": [
      {
        "nom": "Tableau de synthèse E5",
        "detail": "BTS SIO, épreuve E5",
        "lien": "assets/docs/Tableau_synthese_E5_Zaynab_Nour_Ebad.pdf",
        "fichier": "Tableau_synthese_E5_Zaynab_Nour_Ebad.pdf"
      },
      {
        "nom": "Curriculum Vitæ",
        "detail": "BTS SIO SLAM, alternance NAALI",
        "lien": "assets/docs/CV_Zaynab_Nour_Ebad.pdf",
        "fichier": "CV_Zaynab_Nour_Ebad.pdf"
      }
    ]
  }
};
