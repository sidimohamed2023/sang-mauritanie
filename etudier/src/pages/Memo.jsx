import { memo, regles } from '../data/memo.js'

export default function Memo() {
  return (
    <section className="section monter">
      <div className="conteneur" style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
          <h1 style={{ fontSize: 'clamp(32px, 4vw, 42px)' }}>Aide-mémoire</h1>
          <p className="explication">Les opérateurs d’agrégation à connaître pour l’examen.</p>
        </div>

        <div className="grille">
          {memo.map((m) => (
            <div key={m.op} className="carte soulever" style={{ display: 'flex', flexDirection: 'column', gap: 8 }}>
              <span className="mono" style={{ color: 'var(--bleu-fonce)', fontWeight: 500, fontSize: 17 }}>{m.op}</span>
              <span className="explication">{m.def}</span>
              <code className="memo-code">{m.code}</code>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 24 }}>À retenir : « $ » ou « 1 » ?</h2>
        <div className="regles">
          {regles.map((r) => (
            <div key={r.code} className="regle">
              <code>{r.code}</code>
              <span className="explication">{r.texte}</span>
            </div>
          ))}
        </div>

        <h2 style={{ fontSize: 24 }}>Calculer un pourcentage</h2>
        <div className="carte" style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
          <p className="explication">
            Il faut le nombre du groupe et le total sur la même ligne. Un 1er <code>$group</code> compte par groupe, un 2e{' '}
            <code>$group</code> (<code>_id: null</code>) calcule le total et garde les lignes avec <code>$push</code>, puis{' '}
            <code>$unwind</code> redonne une ligne par groupe.
          </p>
          <code className="memo-code">{'{ $round: [ { $multiply: [ { $divide: ["$nb", "$total"] }, 100 ] }, 2 ] }'}</code>
        </div>
      </div>
    </section>
  )
}
