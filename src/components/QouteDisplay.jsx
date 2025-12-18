import { useState, useEffect } from 'react'

const QuoteDisplay = () => {
  const [quote, setQuote] = useState({ text: '', author: '' })
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    fetch('https://zenquotes.io/api/random')
      .then(res => res.json())
      .then(data => {
        setQuote({
          text: data[0].q,
          author: data[0].a || 'Anonymous'
        })
        setLoading(false)
      })
      .catch(() => {
        setQuote({ text: 'Code is like humor. When you have to explain it, it’s bad.', author: 'Cory House' })
        setLoading(false)
      })
  }, [])

  if (loading) {
    return (
      <div style={{
        background: 'rgba(255,255,255,0.95)',
        borderRadius: '20px',
        padding: '2rem',
        textAlign: 'center',
        marginBottom: '2rem',
        boxShadow: '0 10px 30px rgba(0,0,0,0.1)'
      }}>
        <div style={{ color: '#64748b' }}>Loading inspiration...</div>
      </div>
    )
  }

  return (
    <div style={{
      background: 'rgba(255,255,255,0.95)',
      borderRadius: '20px',
      padding: '2.5rem',
      textAlign: 'center',
      marginBottom: '2rem',
      boxShadow: '0 20px 40px rgba(0,0,0,0.1)',
      borderLeft: '5px solid #667eea'
    }}>
      <p style={{
        fontSize: '1.3rem',
        fontStyle: 'italic',
        color: '#1e293b',
        marginBottom: '1rem',
        lineHeight: 1.6
      }}>
        "{quote.text}"
      </p>
      <p style={{
        fontSize: '1.1rem',
        fontWeight: '600',
        color: '#667eea'
      }}>
        — {quote.author}
      </p>
      <div style={{ marginTop: '1rem', fontSize: '0.9rem', color: '#64748b' }}>
        ZenQuotes API
      </div>
    </div>
  )
}

export default QuoteDisplay
