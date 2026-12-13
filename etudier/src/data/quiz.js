// Questions du quiz (QCM des examens de NoSQL).
// bonne = index de la bonne réponse dans "choix".

export const quiz = [
  {
    q: 'Dans MongoDB, chaque élément d’une collection est appelé…',
    choix: ['Table', 'Colonne', 'Document', 'Ligne'],
    bonne: 2,
    explication: 'Une collection contient des documents (au format BSON/JSON).',
  },
  {
    q: 'Quelle requête trouve les utilisateurs dont l’email se termine par « @gmail.com » ?',
    choix: [
      'db.users.find({ email: /@gmail\\.com$/ })',
      'db.users.find({ email: /^gmail/ })',
      'db.users.find({ email: { $regex: "@gmail.com" } })',
      'db.users.find({ $regex: email = "@gmail.com" })',
    ],
    bonne: 0,
    explication: 'Le $ oblige l’email à se terminer par @gmail.com, et \\. désigne un vrai point.',
  },
  {
    q: 'Lequel n’est PAS une caractéristique de MongoDB ?',
    choix: [
      'Stockage sous forme de documents JSON',
      'Collections à la place des tables',
      'Schéma fixe pour chaque document',
      'Structure flexible des documents',
    ],
    bonne: 2,
    explication: 'MongoDB a justement un schéma flexible.',
  },
  {
    q: 'Quel opérateur permet de filtrer des documents dans un pipeline d’agrégation ?',
    choix: ['$group', '$match', '$sort', '$project'],
    bonne: 1,
    explication: '$match garde seulement les documents qui respectent la condition, comme WHERE en SQL.',
  },
  {
    q: 'Quel opérateur permet de regrouper des documents ?',
    choix: ['$match', '$group', '$find', '$filter'],
    bonne: 1,
    explication: '$group regroupe selon une clé, comme GROUP BY en SQL.',
  },
  {
    q: 'MongoDB utilise quel modèle de gestion des accès ?',
    choix: ['ACL', 'RBAC (contrôle d’accès basé sur les rôles)', 'JWT', 'OAuth'],
    bonne: 1,
    explication: 'On donne des rôles aux utilisateurs, et chaque rôle donne des droits.',
  },
  {
    q: 'Quel rôle permet à un utilisateur de lire et modifier les données ?',
    choix: ['read', 'write', 'readWrite', 'dbAdmin'],
    bonne: 2,
    explication: 'read lit seulement ; dbAdmin sert à l’administration ; write n’existe pas.',
  },
  {
    q: 'MongoDB Atlas est…',
    choix: [
      'Un outil de visualisation de données',
      'Une base de données relationnelle',
      'Un service cloud pour héberger et gérer des bases MongoDB',
      'Un langage de requête MongoDB',
    ],
    bonne: 2,
    explication: 'Atlas héberge les bases MongoDB dans le cloud.',
  },
  {
    q: 'Quelle information faut-il pour se connecter à MongoDB Atlas depuis Python ?',
    choix: ['Une adresse IP uniquement', 'Une chaîne de connexion (URI)', 'Le nom du fichier JSON', 'Une clé USB'],
    bonne: 1,
    explication: 'MongoClient("mongodb+srv://utilisateur:motdepasse@cluster0.xxxxx.mongodb.net/")',
  },
  {
    q: 'Que fait { $unwind: "$items" } ?',
    choix: [
      'Il supprime le tableau items',
      'Il crée un document par élément du tableau items',
      'Il trie les éléments de items',
      'Il compte les éléments de items',
    ],
    bonne: 1,
    explication: 'Après $unwind, items contient un seul objet dans chaque document.',
  },
  {
    q: 'Que renvoie toujours $lookup dans le champ « as » ?',
    choix: ['Un nombre', 'Un objet', 'Un tableau', 'Un texte'],
    bonne: 2,
    explication: 'C’est pour ça qu’on ajoute souvent un $unwind juste après.',
  },
  {
    q: 'Dans $project, que veut dire nom_produit: "$produit.nom" ?',
    choix: [
      'Garder le champ nom_produit tel quel',
      'Créer nom_produit avec la valeur de produit.nom',
      'Cacher le champ produit.nom',
      'Écrire le texte "$produit.nom"',
    ],
    bonne: 1,
    explication: 'Le $ devant un nom de champ veut dire « la valeur de ce champ ».',
  },
]
