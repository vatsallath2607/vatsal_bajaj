'use client'

import { useState } from 'react'
import InputSection from '../components/InputSection'
import ResultsSection from '../components/ResultsSection'

export default function Home() {
  const [result, setResult] = useState(null)
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleSubmit = async (inputValue) => {
    const data = inputValue.split(',').map(s => s.trim()).filter(Boolean)
    setError('')
    setResult(null)
    setLoading(true)

    try {
      const res = await fetch('https://bfhl-backend-f3o2.onrender.com/bfhl', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ data }),
      })
      if (!res.ok) throw new Error(`Server error: ${res.status}`)
      const json = await res.json()
      setResult(json)
    } catch (err) {
      setError(err.message)
    } finally {
      setLoading(false)
    }
  }

  const handleClear = () => {
    setResult(null)
    setError('')
  }

  return (
    <main style={{ position: 'relative', zIndex: 1 }}>
      <div style={{ maxWidth: 880, margin: '0 auto', padding: '48px 20px 80px' }}>

        {/* Header */}
        <header style={{ textAlign: 'center', marginBottom: 52 }}>
          <div className="font-mono" style={{
            display: 'inline-block',
            fontSize: 11,
            letterSpacing: 3,
            textTransform: 'uppercase',
            color: 'var(--accent)',
            border: '1px solid rgba(56,189,248,0.25)',
            padding: '5px 16px',
            borderRadius: 20,
            marginBottom: 22,
            background: 'rgba(56,189,248,0.05)',
          }}>
            Bajaj Finserv Health · Dev Challenge
          </div>

          <h1 style={{
            fontFamily: 'Syne, sans-serif',
            fontWeight: 800,
            fontSize: 'clamp(32px, 6vw, 56px)',
            lineHeight: 1.05,
            marginBottom: 14,
          }} className="gradient-text">
            Tree Hierarchy<br />Analyzer
          </h1>

          <p style={{ color: 'var(--muted)', fontSize: 15, fontWeight: 400 }}>
            Enter graph edges to detect trees, cycles, and hierarchies
          </p>
        </header>

        {/* Input */}
        <InputSection
          onSubmit={handleSubmit}
          onClear={handleClear}
          loading={loading}
        />

        {/* Error */}
        {error && (
          <div style={{
            background: 'rgba(248,113,113,0.1)',
            border: '1px solid rgba(248,113,113,0.3)',
            borderRadius: 10,
            padding: '14px 18px',
            color: '#fca5a5',
            fontSize: 14,
            marginBottom: 24,
            fontFamily: 'JetBrains Mono, monospace',
          }}>
            ⚠ {error}
          </div>
        )}

        {/* Loading */}
        {loading && (
          <div style={{ textAlign: 'center', padding: '56px 0', color: 'var(--muted)' }}>
            <div className="spinner" style={{ margin: '0 auto 16px' }} />
            <div className="font-mono" style={{ fontSize: 13, letterSpacing: 1 }}>
              Analyzing node graph…
            </div>
          </div>
        )}

        {/* Results */}
        {result && !loading && <ResultsSection data={result} />}

      </div>
    </main>
  )
}
