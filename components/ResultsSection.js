'use client'

import { useState } from 'react'

function SectionTitle({ icon, label }) {
  return (
    <div className="font-mono" style={{
      fontSize: 11,
      letterSpacing: 2,
      color: 'var(--muted)',
      textTransform: 'uppercase',
      marginBottom: 16,
      display: 'flex',
      alignItems: 'center',
      gap: 8,
    }}>
      <span>{icon}</span> {label}
    </div>
  )
}

function HierarchyItem({ h, index }) {
  const [open, setOpen] = useState(index === 0)
  const isCycle = !!h.has_cycle

  return (
    <div style={{
      border: '1px solid var(--border)',
      borderRadius: 10,
      marginBottom: 10,
      overflow: 'hidden',
    }}>
      <div
        onClick={() => setOpen(o => !o)}
        style={{
          display: 'flex',
          alignItems: 'center',
          gap: 10,
          padding: '12px 16px',
          background: 'var(--surface2)',
          cursor: 'pointer',
          userSelect: 'none',
          transition: 'background 0.15s',
        }}
        onMouseEnter={e => e.currentTarget.style.background = 'rgba(255,255,255,0.04)'}
        onMouseLeave={e => e.currentTarget.style.background = 'var(--surface2)'}
      >
        <span className="font-mono" style={{
          fontSize: 11,
          fontWeight: 700,
          padding: '3px 10px',
          borderRadius: 20,
          ...(isCycle
            ? { background: 'rgba(248,113,113,0.12)', color: 'var(--red)', border: '1px solid rgba(248,113,113,0.3)' }
            : { background: 'rgba(52,211,153,0.12)', color: 'var(--green)', border: '1px solid rgba(52,211,153,0.3)' }
          )
        }}>
          {isCycle ? '⚠ Cycle' : '✅ Tree'}
        </span>

        <span className="font-mono" style={{ fontSize: 14, fontWeight: 700 }}>
          Root: {h.root}
        </span>

        {h.depth && (
          <span className="font-mono" style={{
            marginLeft: 'auto',
            fontSize: 12,
            color: 'var(--muted)',
          }}>
            depth {h.depth}
          </span>
        )}

        <span style={{
          color: 'var(--muted)',
          fontSize: 14,
          marginLeft: h.depth ? 8 : 'auto',
          transition: 'transform 0.2s',
          transform: open ? 'rotate(90deg)' : 'rotate(0deg)',
          display: 'inline-block',
        }}>›</span>
      </div>

      {open && (
        <div style={{ padding: '14px 16px', borderTop: '1px solid var(--border)' }}>
          <pre className="font-mono" style={{
            background: 'var(--surface2)',
            borderRadius: 8,
            padding: '14px',
            fontSize: 12,
            color: '#7dd3fc',
            overflowX: 'auto',
            whiteSpace: 'pre-wrap',
            wordBreak: 'break-all',
            lineHeight: 1.7,
          }}>
            {JSON.stringify(h.tree, null, 2)}
          </pre>
        </div>
      )}
    </div>
  )
}

export default function ResultsSection({ data }) {
  const s = data.summary
  const nonCyclic = (data.hierarchies || []).filter(h => !h.has_cycle)
  const cyclic    = (data.hierarchies || []).filter(h =>  h.has_cycle)

  const cardStyle = {
    marginBottom: 16,
    padding: '22px 24px',
  }

  return (
    <div>
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        gap: 12,
        marginBottom: 24,
      }}>
        <div className="font-mono" style={{
          fontSize: 11,
          letterSpacing: 2,
          color: 'var(--accent)',
          textTransform: 'uppercase',
          whiteSpace: 'nowrap',
        }}>Results</div>
        <div style={{ flex: 1, height: 1, background: 'var(--border)' }} />
      </div>

      {/* User Info */}
      <div className="card animate-fadeUp" style={cardStyle}>
        <SectionTitle icon="👤" label="User Info" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 12 }}>
          {[
            { key: 'User ID', value: data.user_id },
            { key: 'Email', value: data.email_id },
            { key: 'Roll Number', value: data.college_roll_number },
          ].map(({ key, value }) => (
            <div key={key} style={{
              background: 'var(--surface2)',
              borderRadius: 8,
              padding: '12px 14px',
            }}>
              <div className="font-mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1, marginBottom: 4 }}>
                {key}
              </div>
              <div style={{ fontSize: 14, fontWeight: 500, wordBreak: 'break-all' }}>{value}</div>
            </div>
          ))}
        </div>
      </div>

      {/* Summary */}
      <div className="card animate-fadeUp delay-1" style={cardStyle}>
        <SectionTitle icon="📊" label="Summary" />
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: 12 }}>
          <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '16px', textAlign: 'center' }}>
            <div className="font-mono" style={{ fontSize: 36, fontWeight: 700, color: 'var(--green)', lineHeight: 1, marginBottom: 6 }}>
              {s.total_trees}
            </div>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Trees</div>
          </div>
          <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '16px', textAlign: 'center' }}>
            <div className="font-mono" style={{ fontSize: 36, fontWeight: 700, color: 'var(--red)', lineHeight: 1, marginBottom: 6 }}>
              {s.total_cycles}
            </div>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Cycles</div>
          </div>
          <div style={{ background: 'var(--surface2)', borderRadius: 10, padding: '16px', textAlign: 'center' }}>
            <div className="font-mono" style={{ fontSize: 28, fontWeight: 700, color: 'var(--accent)', lineHeight: 1, marginBottom: 6 }}>
              {s.largest_tree_root || '—'}
            </div>
            <div className="font-mono" style={{ fontSize: 10, color: 'var(--muted)', textTransform: 'uppercase', letterSpacing: 1 }}>Largest Root</div>
          </div>
        </div>
      </div>

      {/* Hierarchies */}
      <div className="card animate-fadeUp delay-2" style={cardStyle}>
        <SectionTitle icon="🌲" label={`Hierarchies (${data.hierarchies.length})`} />
        {data.hierarchies.map((h, i) => (
          <HierarchyItem key={i} h={h} index={i} />
        ))}
      </div>

      {/* Invalid Entries */}
      <div className="card animate-fadeUp delay-3" style={cardStyle}>
        <SectionTitle icon="❌" label="Invalid Entries" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {data.invalid_entries.length > 0
            ? data.invalid_entries.map((e, i) => (
                <span key={i} className="font-mono" style={{
                  fontSize: 13,
                  padding: '5px 12px',
                  borderRadius: 6,
                  background: 'rgba(248,113,113,0.08)',
                  border: '1px solid rgba(248,113,113,0.3)',
                  color: '#fca5a5',
                }}>{e}</span>
              ))
            : <span className="font-mono" style={{ fontSize: 13, color: 'var(--muted)' }}>No invalid entries</span>
          }
        </div>
      </div>

      {/* Duplicate Edges */}
      <div className="card animate-fadeUp delay-4" style={cardStyle}>
        <SectionTitle icon="🔁" label="Duplicate Edges" />
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          {data.duplicate_edges.length > 0
            ? data.duplicate_edges.map((e, i) => (
                <span key={i} className="font-mono" style={{
                  fontSize: 13,
                  padding: '5px 12px',
                  borderRadius: 6,
                  background: 'rgba(251,191,36,0.08)',
                  border: '1px solid rgba(251,191,36,0.3)',
                  color: '#fcd34d',
                }}>{e}</span>
              ))
            : <span className="font-mono" style={{ fontSize: 13, color: 'var(--muted)' }}>No duplicate edges</span>
          }
        </div>
      </div>
    </div>
  )
}
