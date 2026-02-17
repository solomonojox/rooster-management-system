// A curated palette of vivid border colors that look great as card accents
const BORDER_COLORS = [
    '#6C63FF', // indigo
    '#FF6B6B', // coral red
    '#00C9A7', // mint green
    '#FFA94D', // warm orange
    '#4DABF7', // sky blue
    '#F06595', // pink
    '#51CF66', // green
    '#CC5DE8', // purple
    '#FF8787', // soft red
    '#20C997', // teal
]

/**
 * Converts a hex color to RGB components.
 */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
    const cleaned = hex.replace('#', '')
    const bigint = parseInt(cleaned, 16)
    return {
        r: (bigint >> 16) & 255,
        g: (bigint >> 8) & 255,
        b: bigint & 255,
    }
}

/**
 * Produces a light rgba background from a hex border color.
 * Opacity is low (0.12) so the tint is very subtle.
 */
function toBackgroundTint(hex: string, opacity = 0.05): string {
    const { r, g, b } = hexToRgb(hex)
    return `rgba(${r}, ${g}, ${b}, ${opacity})`
}

/**
 * Deterministically picks a color pair for a shift based on its id.
 * Same id → same colors every render, no randomness at runtime.
 */
export function getShiftColors(id: string): {
    borderColor: string
    backgroundColor: string
} {
    // Simple hash: sum char codes
    let hash = 0
    for (let i = 0; i < id.length; i++) {
        hash = (hash + id.charCodeAt(i)) % BORDER_COLORS.length
    }
    const borderColor = BORDER_COLORS[hash]
    const backgroundColor = toBackgroundTint(borderColor)
    return { borderColor, backgroundColor }
}