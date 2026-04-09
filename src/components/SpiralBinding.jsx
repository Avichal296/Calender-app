export default function SpiralBinding({ count = 24 }) {
  return (
    <div style={{
      background: '#ede7de',
      borderTop: '1px solid #d6cfc4',
      borderBottom: '1px solid #d6cfc4',
      padding: '10px 0',
      display: 'flex',
      justifyContent: 'center',
      position: 'relative',
      overflow: 'hidden',
    }}>
      <div style={{
        position: 'absolute', inset: '0 0 auto', height: 4,
        background: 'linear-gradient(to bottom,rgba(0,0,0,.08),transparent)',
      }} />
      <div style={{ display: 'flex', gap: 13, padding: '0 16px', flexWrap: 'nowrap' }}>
        {Array.from({ length: count }).map((_, i) => (
          <div
            key={i}
            style={{
              width: 20, height: 20,
              borderRadius: '50%',
              background: '#d8d0c8',
              border: '2px solid #c4bdb2',
              flexShrink: 0,
              position: 'relative',
              boxShadow: 'inset 0 2px 4px rgba(0,0,0,.18), 0 1px 0 rgba(255,255,255,.5)',
              transform: `scale(${0.92 + Math.sin(i * 1.3) * 0.06})`,
            }}
          >
            <div style={{
              position: 'absolute', top: 4, left: 4,
              width: 8, height: 8,
              borderRadius: '50%',
              background: 'rgba(0,0,0,.1)',
            }} />
          </div>
        ))}
      </div>
    </div>
  )
}
