// Aide-mémoire des opérateurs d'agrégation.

export const memo = [
  { op: '$match', def: 'Filtrer les documents, comme WHERE en SQL.', code: '{ $match: { client: "Ali" } }' },
  { op: '$group', def: 'Regrouper et calculer : $sum, $avg, $max, $first.', code: '{ $group: { _id: "$client", nb: { $sum: 1 } } }' },
  { op: '$unwind', def: 'Créer un document par élément d’un tableau.', code: '{ $unwind: "$items" }' },
  { op: '$lookup', def: 'Faire une jointure avec une autre collection.', code: '{ $lookup: { from, localField, foreignField, as } }' },
  { op: '$project', def: 'Garder (1), cacher (0) ou renommer des champs.', code: '{ $project: { _id: 0, nom: 1, prix: "$p.prix" } }' },
  { op: '$sort + $limit', def: 'Trier (1 croissant, −1 décroissant), puis garder les N premiers.', code: '{ $sort: { prix: -1 } }, { $limit: 3 }' },
  { op: '$cond', def: 'Si… alors… sinon : compter seulement certains documents.', code: '{ $sum: { $cond: [ { $eq: ["$genre", "F"] }, 1, 0 ] } }' },
  { op: '$divide + $multiply', def: 'Calculer un pourcentage : nb ÷ total × 100.', code: '{ $multiply: [ { $divide: ["$nb", "$total"] }, 100 ] }' },
  { op: '$round', def: 'Arrondir à N décimales (MongoDB 4.2 ou plus).', code: '{ $round: ["$moyenne", 2] }' },
]

export const regles = [
  { code: 'champ: 1', texte: 'garde le champ, avec le même nom' },
  { code: 'champ: 0', texte: 'cache le champ (souvent _id: 0)' },
  { code: 'nouveau: "$champ"', texte: 'nouveau nom ← valeur du champ' },
  { code: '"champ"', texte: 'sans $, c’est juste un texte' },
]
