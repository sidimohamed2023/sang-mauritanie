import { useState } from 'react'

export default function CodeBlock({ code }) {
  const [copie, setCopie] = useState(false)

  const copier = async () => {
    try {
      await navigator.clipboard.writeText(code)
      setCopie(true)
      setTimeout(() => setCopie(false), 1500)
    } catch {
      setCopie(false)
    }
  }

  return (
    <div className="code">
      <pre>{code}</pre>
      <button type="button" onClick={copier}>{copie ? 'Copié ✓' : 'Copier'}</button>
    </div>
  )
}
