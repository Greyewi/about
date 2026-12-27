import React from 'react'

// Wraps each colon of a page title in a span so the Russian monospace display
// font can pull it closer to its neighbours (see Title in ./styles).
export function tightColons(text: string): React.ReactNode {
    const parts = text.split(':')
    if (parts.length === 1) return text
    return parts.map((part, i) => (
        <React.Fragment key={i}>
            {i > 0 && <span>:</span>}
            {part}
        </React.Fragment>
    ))
}
