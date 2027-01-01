import { profile } from '../data/profile'

// Ubah objek jadi baris-baris JSON: [indentasi, key, value, akhiran].
function toLines(data) {
  const entries = Object.entries(data)
  const lines = [[0, null, null, '{']]

  entries.forEach(([key, value], i) => {
    const comma = i < entries.length - 1 ? ',' : ''

    if (Array.isArray(value)) {
      lines.push([1, key, null, '['])
      value.forEach((item, j) => {
        lines.push([2, null, JSON.stringify(item), j < value.length - 1 ? ',' : ''])
      })
      lines.push([1, null, null, `]${comma}`])
    } else {
      lines.push([1, key, JSON.stringify(value), comma])
    }
  })

  lines.push([0, null, null, '}'])
  return lines
}

export default function ProfileCode() {
  return (
    <figure className="overflow-hidden rounded-card border border-line bg-surface">
      <figcaption className="border-b border-line px-4 py-3 font-mono text-xs text-muted">
        rizal.json
      </figcaption>

      <pre className="overflow-x-auto py-4 pr-4 font-mono text-xs leading-6 text-muted">
        <code>
          {toLines(profile).map(([indent, key, value, tail], i) => (
            <span key={i} className="flex">
              <span aria-hidden="true" className="w-10 shrink-0 pr-4 text-right text-muted/60 select-none">
                {i + 1}
              </span>
              <span>
                {'  '.repeat(indent)}
                {key && (
                  <>
                    <span className="text-accent">&quot;{key}&quot;</span>:{' '}
                  </>
                )}
                {value && <span className="text-ink">{value}</span>}
                {tail}
              </span>
            </span>
          ))}
        </code>
      </pre>
    </figure>
  )
}
