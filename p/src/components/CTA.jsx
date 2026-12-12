import { useState } from 'react'

export default function CTA() {
  const [email, setEmail] = useState('')
  const [sent, setSent] = useState(false)

  const submit = (e) => {
    e.preventDefault()
    if (email.trim()) setSent(true)
  }

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="cta">
          <h2>Rejoignez Unizib</h2>
          <p>Laissez votre email, on vous prévient dès le lancement.</p>
          {sent ? (
            <p className="cta-success">Merci ! Vous êtes inscrit ✓</p>
          ) : (
            <form className="cta-form" onSubmit={submit}>
              <input
                type="email"
                required
                placeholder="votre@email.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              <button type="submit" className="btn btn-primary">S'inscrire</button>
            </form>
          )}
        </div>
      </div>
    </section>
  )
}
