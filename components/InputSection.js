'use client'

import { useState } from 'react'

export default function InputSection({ onSubmit, onClear, loading }) {
  const [value, setValue] = useState('A->B, A->C, B->D, X->Y, hello, A->A, G->H, G->H')

  const handleSubmit = () => {
    if (!value.trim()) return
    onSubmit(value)
  }

  const handleClear = () => {
    setValue('')
    onClear()
  }

  return (
    <div className="card card-top-bar" style={{ padding: '28px', marginBottom: 24 }}>

      <label className="font-mono" style={{
        display: 'block',
        fontSize: 11,
        letterSpacing: 2,
        color: 'var(--accent)',
        textTransform: 'uppercase',
        marginBottom: 12,
      }}>
        Node List Input
      </label>

      <textarea
        value={value}
        onChange={e => setValue(e.target.value)}
        placeholder="A->B, A->C, B->D, X->Y, hello, 1->2"
        rows={4}
        style={{
          width: '100%',
          background: 'var(--surface2)',
          border: '1px solid var(--border)',
          borderRadius: 10,
          color: 'var(--text)',
          fontFamily: 'JetBrains Mono, monospace',
          fontSize: 14,
          padding: '14px 16px',
          resize: 'vertical',
          outline: 'none',
          lineHeight: 1.7,
          transition: 'border-color 0.2s, box-shadow 0.2s',
        }}
        onFocus={e => {
          e.target.style.borderColor = 'var(--accent)'
          e.target.style.boxShadow = '0 0 0 3px rgba(56,189,248,0.1)'
        }}
        onBlur={e => {
          e.target.style.borderColor = 'var(--border)'
          e.target.style.boxShadow = 'none'
        }}
      />

      <div className="font-mono" style={{
        fontSize: 12,
        color: 'var(--muted)',
        marginTop: 10,
        lineHeight: 1.6,
      }}>
        Format: <span style={{ color: 'var(--accent)' }}>X→Y</span> pairs separated by commas &nbsp;·&nbsp;
        Single uppercase letters only &nbsp;·&nbsp;
        Self-loops & non-uppercase = invalid
      </div>

      <div style={{ display: 'flex', gap: 12, marginTop: 18, flexWrap: 'wrap' }}>
        <button
          className="btn-primary"
          onClick={handleSubmit}
          disabled={loading}
          style={{ flex: 1, minWidth: 140 }}
        >
          {loading ? 'Analyzing…' : '▶  Analyze Nodes'}
        </button>
        <button className="btn-secondary" onClick={handleClear}>
          Clear
        </button>
      </div>
    </div>
  )
}
