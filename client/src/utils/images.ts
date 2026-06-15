const PLACEHOLDER_SVG = encodeURIComponent(
  `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#e0e0e0"/>
    <text x="400" y="280" font-family="Inter,Arial,sans-serif" font-size="24" fill="#999" text-anchor="middle">Image not available</text>
    <text x="400" y="320" font-family="Inter,Arial,sans-serif" font-size="14" fill="#bbb" text-anchor="middle">BizGuides</text>
  </svg>`
)

export const FALLBACK_IMAGE = `data:image/svg+xml;charset=utf-8,${PLACEHOLDER_SVG}`

export function onImageError(e: React.SyntheticEvent<HTMLImageElement>) {
  const img = e.currentTarget
  if (img.src !== FALLBACK_IMAGE) {
    img.src = FALLBACK_IMAGE
  }
}
