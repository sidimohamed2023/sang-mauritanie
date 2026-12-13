// Sujets corrigés de NoSQL (MongoDB).
// Chaque question : texte, code de la correction, explication, résultat (facultatif).

export const sujets = [
  {
    id: 'ecommerce',
    titre: 'E-Commerce',
    collections: 'produits et commandes',
    operateurs: ['$unwind', '$lookup', 'pymongo'],
    donnees: `// produits
{ "_id": 1, "nom": "Laptop",  "categorie": "Informatique", "prix": 30000 }
{ "_id": 2, "nom": "Souris",  "categorie": "Informatique", "prix": 500 }
{ "_id": 3, "nom": "Clavier", "categorie": "Informatique", "prix": 1500 }

// commandes
{ "_id": 1, "client": "Ali",  "date": "2025-01-10",
  "items": [ { "produit_id": 1, "quantite": 1 }, { "produit_id": 2, "quantite": 2 } ] }
{ "_id": 2, "client": "Sara", "date": "2025-01-11",
  "items": [ { "produit_id": 2, "quantite": 1 } ] }
{ "_id": 3, "client": "Ali",  "date": "2025-01-12",
  "items": [ { "produit_id": 3, "quantite": 1 } ] }`,
    questions: [
      {
        q: 'Afficher les produits dont le prix est supérieur à 1000.',
        code: `db.produits.find({ prix: { $gt: 1000 } })`,
        explication: '$gt veut dire « plus grand que ».',
        resultat: `{ _id: 1, nom: "Laptop",  categorie: "Informatique", prix: 30000 }
{ _id: 3, nom: "Clavier", categorie: "Informatique", prix: 1500 }`,
      },
      {
        q: 'Afficher uniquement les noms des produits.',
        code: `db.produits.find({}, { _id: 0, nom: 1 })`,
        explication: 'Le premier objet est le filtre (vide = tout). Le deuxième est la projection : nom: 1 garde le champ, _id: 0 le cache.',
        resultat: `{ nom: "Laptop" }
{ nom: "Souris" }
{ nom: "Clavier" }`,
      },
      {
        q: 'Insérer le produit { "nom": "Casque", "categorie": "Audio", "prix": 2000 }.',
        code: `db.produits.insertOne({ nom: "Casque", categorie: "Audio", prix: 2000 })`,
        explication: 'Sans _id, MongoDB crée un ObjectId automatiquement. On peut aussi ajouter _id: 4.',
        resultat: `{ acknowledged: true, insertedId: ObjectId("...") }`,
      },
      {
        q: 'Fixer à 600 le prix du produit ayant _id = 2.',
        code: `db.produits.updateOne({ _id: 2 }, { $set: { prix: 600 } })`,
        explication: '$set remplace la valeur du champ.',
        resultat: `{ acknowledged: true, matchedCount: 1, modifiedCount: 1 }`,
      },
      {
        q: 'Calculer le nombre total de commandes par client.',
        code: `db.commandes.aggregate([
  { $group: { _id: "$client", nb_commandes: { $sum: 1 } } }
])`,
        explication: '$sum: 1 ajoute 1 pour chaque document du groupe : on compte.',
        resultat: `{ _id: "Ali",  nb_commandes: 2 }
{ _id: "Sara", nb_commandes: 1 }`,
      },
      {
        q: 'Avec $unwind, calculer la quantité totale vendue par produit.',
        code: `db.commandes.aggregate([
  { $unwind: "$items" },
  { $group: { _id: "$items.produit_id", quantite_totale: { $sum: "$items.quantite" } } }
])`,
        explication: 'Après $unwind, items n’est plus un tableau : il contient un seul objet par document. On écrit donc "$items.produit_id" directement.',
        resultat: `{ _id: 1, quantite_totale: 1 }
{ _id: 2, quantite_totale: 3 }
{ _id: 3, quantite_totale: 1 }`,
      },
      {
        q: 'Avec $unwind, calculer le nombre total de produits vendus.',
        code: `db.commandes.aggregate([
  { $unwind: "$items" },
  { $group: { _id: null, total_produits_vendus: { $sum: "$items.quantite" } } }
])`,
        explication: '_id: null met tous les documents dans un seul groupe.',
        resultat: `{ _id: null, total_produits_vendus: 5 }`,
      },
      {
        q: 'Avec $unwind et $lookup, afficher les commandes avec le nom et le prix des produits.',
        code: `db.commandes.aggregate([
  { $unwind: "$items" },
  { $lookup: {
      from: "produits",
      localField: "items.produit_id",
      foreignField: "_id",
      as: "produit"
  } },
  { $unwind: "$produit" },
  { $project: {
      _id: 0, client: 1, date: 1,
      nom_produit: "$produit.nom",
      prix: "$produit.prix",
      quantite: "$items.quantite"
  } }
])`,
        explication: '$lookup renvoie toujours un tableau : le deuxième $unwind le transforme en objet simple.',
        resultat: `{ client: "Ali",  date: "2025-01-10", nom_produit: "Laptop",  prix: 30000, quantite: 1 }
{ client: "Ali",  date: "2025-01-10", nom_produit: "Souris",  prix: 600,   quantite: 2 }
{ client: "Sara", date: "2025-01-11", nom_produit: "Souris",  prix: 600,   quantite: 1 }
{ client: "Ali",  date: "2025-01-12", nom_produit: "Clavier", prix: 1500,  quantite: 1 }`,
      },
      {
        q: 'En Python (pymongo), exécuter le pipeline précédent seulement pour le client "Ali".',
        code: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["ecommerce"]

pipeline = [
    {"$match": {"client": "Ali"}},
    {"$unwind": "$items"},
    {"$lookup": {"from": "produits", "localField": "items.produit_id",
                 "foreignField": "_id", "as": "produit"}},
    {"$unwind": "$produit"},
    {"$project": {"_id": 0, "client": 1, "date": 1,
                  "nom_produit": "$produit.nom", "prix": "$produit.prix",
                  "quantite": "$items.quantite"}}
]

for commande in db.commandes.aggregate(pipeline):
    print(commande)

client.close()`,
        explication: 'Le $match est placé en premier : on filtre avant la jointure, c’est plus rapide. En Python, les opérateurs s’écrivent entre guillemets.',
      },
      {
        q: 'Avec $unwind et $lookup, calculer le chiffre d’affaires total (prix × quantité).',
        code: `db.commandes.aggregate([
  { $unwind: "$items" },
  { $lookup: { from: "produits", localField: "items.produit_id", foreignField: "_id", as: "produit" } },
  { $unwind: "$produit" },
  { $group: {
      _id: null,
      chiffre_affaires: { $sum: { $multiply: ["$produit.prix", "$items.quantite"] } }
  } }
])`,
        explication: '$multiply calcule prix × quantité pour chaque ligne, puis $sum additionne tout. 30000 + 1200 + 600 + 1500 = 33300.',
        resultat: `{ _id: null, chiffre_affaires: 33300 }`,
      },
    ],
  },
  {
    id: 'covid',
    titre: 'COVID-19',
    collections: 'countries et covid_cases',
    operateurs: ['$group', '$lookup', '$sort'],
    donnees: `// countries
{ "_id": "MR", "Country": "Mauritania", "WHO_region": "AFRO", "Population": ... }

// covid_cases
{ "Date_reported": "2020-03-...", "Country_code": "MR",
  "New_cases": 1, "Cumulative_cases": 1,
  "New_deaths": 0, "Cumulative_deaths": 0, "Severity": "..." }`,
    questions: [
      {
        q: 'Avec une agrégation, afficher le nom et la population des pays de la région AFRO, sans _id.',
        code: `db.countries.aggregate([
  { $match: { WHO_region: "AFRO" } },
  { $project: { _id: 0, Country: 1, Population: 1 } }
])`,
        explication: '$match filtre, puis $project choisit les champs à afficher.',
      },
      {
        q: 'Trouver les rapports où New_deaths est supérieur à 100 (date et code pays).',
        code: `db.covid_cases.find(
  { New_deaths: { $gt: 100 } },
  { _id: 0, Date_reported: 1, Country_code: 1 }
)`,
        explication: 'Le filtre puis la projection, comme un SELECT ... WHERE en SQL.',
      },
      {
        q: 'Calculer le total des cas cumulés par pays.',
        code: `db.covid_cases.aggregate([
  { $group: { _id: "$Country_code", total: { $sum: "$Cumulative_cases" } } },
  { $project: { _id: 0, Country_code: "$_id", total: 1 } }
])`,
        explication: 'Cumulative_cases est déjà un total : $sum le gonfle. Pour le vrai total, $max est plus juste. Mais la consigne demande la somme.',
      },
      {
        q: 'Calculer la moyenne des nouveaux cas par niveau de sévérité.',
        code: `db.covid_cases.aggregate([
  { $group: { _id: "$Severity", moyenne_new_cases: { $avg: "$New_cases" } } }
])`,
        explication: '$avg calcule la moyenne dans chaque groupe.',
      },
      {
        q: 'Trouver le nombre maximum de décès en une seule journée.',
        code: `db.covid_cases.aggregate([
  { $group: { _id: null, max_deces: { $max: "$New_deaths" } } },
  { $project: { _id: 0, max_deces: 1 } }
])`,
        explication: '_id: null regroupe tout, puis $max garde la plus grande valeur.',
      },
      {
        q: 'Compter le nombre total de documents dans covid_cases.',
        code: `db.covid_cases.countDocuments()`,
        explication: 'countDocuments() compte les documents de la collection.',
      },
      {
        q: 'Afficher les 5 rapports ayant le plus de nouveaux cas.',
        code: `db.covid_cases.find().sort({ New_cases: -1 }).limit(5)`,
        explication: '-1 trie dans l’ordre décroissant, puis limit(5) garde les 5 premiers.',
      },
      {
        q: 'Identifier les 3 pays les plus peuplés.',
        code: `db.countries.find().sort({ Population: -1 }).limit(3)`,
        explication: 'Même méthode : trier puis limiter.',
      },
      {
        q: 'Faire une jointure countries ↔ covid_cases (alias historique_covid).',
        code: `db.countries.aggregate([
  { $lookup: {
      from: "covid_cases",
      localField: "_id",
      foreignField: "Country_code",
      as: "historique_covid"
  } }
])`,
        explication: 'Chaque pays reçoit un tableau historique_covid avec tous ses rapports.',
      },
      {
        q: 'Avec la jointure précédente, garder seulement les pays de la région AFRO.',
        code: `db.countries.aggregate([
  { $lookup: { from: "covid_cases", localField: "_id", foreignField: "Country_code", as: "historique_covid" } },
  { $match: { WHO_region: "AFRO" } }
])`,
        explication: 'Mettre le $match avant le $lookup donne le même résultat et c’est plus rapide.',
      },
      {
        q: 'Afficher le total des cas cumulés pour la Mauritanie (MR).',
        code: `db.covid_cases.aggregate([
  { $match: { Country_code: "MR" } },
  { $group: { _id: "$Country_code", total_cas: { $sum: "$Cumulative_cases" } } }
])`,
        explication: '$match garde la Mauritanie, $group additionne ses rapports.',
      },
      {
        q: 'Trouver le pays AFRO avec le moins de décès cumulés (nom et total).',
        code: `db.countries.aggregate([
  { $match: { WHO_region: "AFRO" } },
  { $lookup: { from: "covid_cases", localField: "_id", foreignField: "Country_code", as: "historique_covid" } },
  { $unwind: "$historique_covid" },
  { $group: { _id: "$Country", total_deces: { $sum: "$historique_covid.Cumulative_deaths" } } },
  { $sort: { total_deces: 1 } },
  { $limit: 1 }
])`,
        explication: 'On part de countries (où se trouve WHO_region). $sort: 1 met le plus petit en premier, puis $limit: 1 le garde.',
      },
    ],
  },
  {
    id: 'transport',
    titre: 'BDTransport',
    collections: 'stations et lignes',
    operateurs: ['regex', '$size', 'Python'],
    donnees: `// stations
{ "_id": 1, "nom": "Carrefour Madrid", "ligne_ids": ["l1", "l2"], "position": "Nord" }
{ "_id": 2, "nom": "Marché Central",   "ligne_ids": ["l1"],       "position": "Centre" }

// lignes
{ "_id": "l1", "numero": "10A", "itineraire": ["Carrefour Madrid", "Marché Central"], "horaires": [8, 12, 18] }
{ "_id": "l2", "numero": "20B", "itineraire": ["Carrefour Madrid", "Port de Pêche"],  "horaires": [9, 13, 17] }`,
    questions: [
      {
        q: 'Afficher le nombre total de stations.',
        code: `db.stations.countDocuments()`,
        explication: 'Il y a 2 stations dans l’échantillon.',
        resultat: `2`,
      },
      {
        q: 'Afficher les stations situées au Nord.',
        code: `db.stations.find({ position: "Nord" })`,
        explication: 'Un filtre simple sur le champ position.',
        resultat: `{ _id: 1, nom: "Carrefour Madrid", ligne_ids: ["l1", "l2"], position: "Nord" }`,
      },
      {
        q: 'Afficher les lignes qui passent par Carrefour Madrid.',
        code: `db.lignes.find({ itineraire: "Carrefour Madrid" }, { _id: 0, numero: 1 })`,
        explication: 'Quand le champ est un tableau, MongoDB cherche la valeur à l’intérieur, sans $in.',
        resultat: `{ numero: "10A" }
{ numero: "20B" }`,
      },
      {
        q: 'Pour chaque ligne, afficher les stations desservies.',
        code: `db.lignes.find({}, { _id: 0, numero: 1, itineraire: 1 })`,
        explication: 'L’itinéraire contient déjà la liste des stations.',
      },
      {
        q: 'Donner le nombre de lignes par station : { "_id": "Carrefour Madrid", "nb de lignes": 2 }.',
        code: `db.stations.aggregate([
  { $unwind: "$ligne_ids" },
  { $group: { _id: "$nom", "nb de lignes": { $sum: 1 } } }
])`,
        explication: 'Variante plus courte : { $project: { _id: "$nom", "nb de lignes": { $size: "$ligne_ids" } } }.',
        resultat: `{ _id: "Carrefour Madrid", "nb de lignes": 2 }
{ _id: "Marché Central",   "nb de lignes": 1 }`,
      },
      {
        q: 'Modifier la requête précédente pour n’afficher que le nombre de lignes de Marché Central.',
        code: `db.stations.aggregate([
  { $match: { nom: "Marché Central" } },
  { $unwind: "$ligne_ids" },
  { $group: { _id: "$nom", "nb de lignes": { $sum: 1 } } },
  { $project: { _id: 0, "nb de lignes": 1 } }
])`,
        explication: 'On ajoute un $match au début et on cache _id à la fin.',
        resultat: `{ "nb de lignes": 1 }`,
      },
      {
        q: 'Quel est le résultat de db.stations.find({ nom: /^M.*l$/ }) ?',
        code: `db.stations.find({ nom: /^M.*l$/ })`,
        explication: '^M : commence par M. .* : n’importe quels caractères. l$ : finit par l. Seul « Marché Central » correspond.',
        resultat: `{ _id: 2, nom: "Marché Central", ligne_ids: ["l1"], position: "Centre" }`,
      },
      {
        q: 'Quel est le résultat de db.lignes.find({ numero: /^1[0-9]A$/ }) ?',
        code: `db.lignes.find({ numero: /^1[0-9]A$/ })`,
        explication: 'Exactement : un 1, puis un chiffre, puis A. « 10A » correspond, « 20B » non.',
        resultat: `{ _id: "l1", numero: "10A", itineraire: ["Carrefour Madrid", "Marché Central"], horaires: [8, 12, 18] }`,
      },
      {
        q: 'Donner le diagramme de classes avec les cardinalités.',
        code: `Station (_id, nom, position)  1..*  ── passe par ──  1..*  Ligne (_id, numero, itineraire, horaires)`,
        explication: 'Une station est desservie par une ou plusieurs lignes, et une ligne passe par une ou plusieurs stations : c’est une association plusieurs-à-plusieurs. Dans la base, elle est représentée par ligne_ids et itineraire.',
      },
      {
        q: 'En Python, afficher le nombre de lignes qui passent par Carrefour Madrid.',
        code: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
# ou dans le cloud : MongoClient("mongodb+srv://utilisateur:motdepasse@cluster0.xxxxx.mongodb.net/")
db = client["BDTransport"]

nb = db.lignes.count_documents({"itineraire": "Carrefour Madrid"})
print("Nombre de lignes passant par Carrefour Madrid :", nb)

client.close()`,
        explication: 'count_documents compte les lignes dont l’itinéraire contient la station.',
        resultat: `Nombre de lignes passant par Carrefour Madrid : 2`,
      },
    ],
  },
  {
    id: 'pharmacie',
    titre: 'Pharmacie',
    collections: 'medicaments et ventes',
    operateurs: ['$sum', '$multiply', '$match'],
    donnees: `// medicaments
{ "_id": 1, "nom": "Paracétamol",  "categorie": "Antidouleur", "prix": 150 }
{ "_id": 2, "nom": "Amoxicilline", "categorie": "Antibiotique", "prix": 900 }
{ "_id": 3, "nom": "Ibuprofène",   "categorie": "Antidouleur", "prix": 300 }
{ "_id": 4, "nom": "Vitamine C",   "categorie": "Complément",  "prix": 500 }

// ventes
{ "_id": 1, "client": "Mohamed", "date": "2025-02-01",
  "lignes": [ { "medicament_id": 1, "quantite": 3 }, { "medicament_id": 4, "quantite": 1 } ] }
{ "_id": 2, "client": "Fatimetou", "date": "2025-02-02",
  "lignes": [ { "medicament_id": 2, "quantite": 2 } ] }
{ "_id": 3, "client": "Mohamed", "date": "2025-02-03",
  "lignes": [ { "medicament_id": 3, "quantite": 1 }, { "medicament_id": 1, "quantite": 2 } ] }`,
    questions: [
      {
        q: 'Afficher les médicaments dont le prix est inférieur ou égal à 300.',
        code: `db.medicaments.find({ prix: { $lte: 300 } })`,
        explication: '$lte veut dire « inférieur ou égal ».',
        resultat: `Paracétamol (150), Ibuprofène (300)`,
      },
      {
        q: 'Afficher le nom et le prix des médicaments Antidouleur, sans _id.',
        code: `db.medicaments.find({ categorie: "Antidouleur" }, { _id: 0, nom: 1, prix: 1 })`,
        explication: 'Le filtre, puis la projection.',
        resultat: `{ nom: "Paracétamol", prix: 150 }
{ nom: "Ibuprofène",  prix: 300 }`,
      },
      {
        q: 'Insérer { "nom": "Doliprane", "categorie": "Antidouleur", "prix": 250 }.',
        code: `db.medicaments.insertOne({ nom: "Doliprane", categorie: "Antidouleur", prix: 250 })`,
        explication: 'insertOne ajoute un seul document.',
      },
      {
        q: 'Augmenter de 50 le prix du médicament _id = 1.',
        code: `db.medicaments.updateOne({ _id: 1 }, { $inc: { prix: 50 } })`,
        explication: '$inc ajoute une valeur au lieu de la remplacer : 150 + 50 = 200.',
      },
      {
        q: 'Supprimer le médicament « Vitamine C ».',
        code: `db.medicaments.deleteOne({ nom: "Vitamine C" })`,
        explication: 'deleteOne supprime le premier document qui correspond.',
      },
      {
        q: 'Afficher les médicaments dont le nom commence par « A ».',
        code: `db.medicaments.find({ nom: /^A/ })`,
        explication: '^ veut dire « commence par ».',
        resultat: `Amoxicilline`,
      },
      {
        q: 'Afficher les 2 médicaments les plus chers.',
        code: `db.medicaments.find().sort({ prix: -1 }).limit(2)`,
        explication: 'Trier par prix décroissant, puis garder les 2 premiers.',
        resultat: `Amoxicilline (900), Vitamine C (500)`,
      },
      {
        q: 'Calculer le nombre de ventes par client.',
        code: `db.ventes.aggregate([
  { $group: { _id: "$client", nb_ventes: { $sum: 1 } } }
])`,
        explication: 'Un groupe par client, et on compte.',
        resultat: `{ _id: "Mohamed",   nb_ventes: 2 }
{ _id: "Fatimetou", nb_ventes: 1 }`,
      },
      {
        q: 'Avec $unwind, calculer la quantité totale vendue par médicament.',
        code: `db.ventes.aggregate([
  { $unwind: "$lignes" },
  { $group: { _id: "$lignes.medicament_id", quantite_totale: { $sum: "$lignes.quantite" } } }
])`,
        explication: 'Ici, le tableau s’appelle lignes et non items.',
        resultat: `{ _id: 1, quantite_totale: 5 }
{ _id: 2, quantite_totale: 2 }
{ _id: 3, quantite_totale: 1 }
{ _id: 4, quantite_totale: 1 }`,
      },
      {
        q: 'Avec $unwind et $lookup, afficher chaque vente avec le nom et le prix du médicament.',
        code: `db.ventes.aggregate([
  { $unwind: "$lignes" },
  { $lookup: { from: "medicaments", localField: "lignes.medicament_id", foreignField: "_id", as: "medicament" } },
  { $unwind: "$medicament" },
  { $project: {
      _id: 0, client: 1, date: 1,
      nom_medicament: "$medicament.nom",
      prix: "$medicament.prix",
      quantite: "$lignes.quantite"
  } }
])`,
        explication: '5 documents pour 3 ventes : $unwind crée un document par ligne de vente.',
        resultat: `{ client: "Mohamed",   date: "2025-02-01", nom_medicament: "Paracétamol",  prix: 150, quantite: 3 }
{ client: "Mohamed",   date: "2025-02-01", nom_medicament: "Vitamine C",   prix: 500, quantite: 1 }
{ client: "Fatimetou", date: "2025-02-02", nom_medicament: "Amoxicilline", prix: 900, quantite: 2 }
{ client: "Mohamed",   date: "2025-02-03", nom_medicament: "Ibuprofène",   prix: 300, quantite: 1 }
{ client: "Mohamed",   date: "2025-02-03", nom_medicament: "Paracétamol",  prix: 150, quantite: 2 }`,
      },
      {
        q: 'Calculer le montant total dépensé par chaque client (prix × quantité).',
        code: `db.ventes.aggregate([
  { $unwind: "$lignes" },
  { $lookup: { from: "medicaments", localField: "lignes.medicament_id", foreignField: "_id", as: "medicament" } },
  { $unwind: "$medicament" },
  { $group: {
      _id: "$client",
      montant_total: { $sum: { $multiply: ["$medicament.prix", "$lignes.quantite"] } }
  } }
])`,
        explication: 'Mohamed : 450 + 500 + 300 + 300 = 1550. Fatimetou : 900 × 2 = 1800.',
        resultat: `{ _id: "Mohamed",   montant_total: 1550 }
{ _id: "Fatimetou", montant_total: 1800 }`,
      },
      {
        q: 'En Python, exécuter le pipeline de la question 10 seulement pour Fatimetou.',
        code: `from pymongo import MongoClient

client = MongoClient("mongodb://localhost:27017/")
db = client["pharmacie"]

pipeline = [
    {"$match": {"client": "Fatimetou"}},
    {"$unwind": "$lignes"},
    {"$lookup": {"from": "medicaments", "localField": "lignes.medicament_id",
                 "foreignField": "_id", "as": "medicament"}},
    {"$unwind": "$medicament"},
    {"$project": {"_id": 0, "client": 1, "date": 1,
                  "nom_medicament": "$medicament.nom", "prix": "$medicament.prix",
                  "quantite": "$lignes.quantite"}}
]

for vente in db.ventes.aggregate(pipeline):
    print(vente)

client.close()`,
        explication: 'Le $match en premier filtre avant la jointure.',
        resultat: `{'client': 'Fatimetou', 'date': '2025-02-02', 'nom_medicament': 'Amoxicilline', 'prix': 900, 'quantite': 2}`,
      },
    ],
  },
]
