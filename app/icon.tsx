import { ImageResponse } from 'next/og'

/**
 * App icon — generated at build time via next/og (no sharp / ImageMagick, no
 * committed binary). Next auto-injects this as the favicon + `<link rel=icon>`
 * and the manifest references it. The mark is the Vitality gem: a mint faceted
 * hexagon with the V, on the brand-dark background.
 */
export const size = { width: 512, height: 512 }
export const contentType = 'image/png'

// Vitality gem mark — the "D · Brilliant" flat-faceted gem (7 facets radiating
// to the culet), solid fills on near-black. viewBox is tight around the gem so
// it fills the icon. Satori renders it via an <img> data-uri.
const MARK = `
<svg xmlns="http://www.w3.org/2000/svg" width="380" height="380" viewBox="0 0 32 32">
  <path d="M6 8.5C6 7.67 6.67 7 7.5 7H24.5C25.33 7 26 7.67 26 8.5V11.2C26 12.03 25.33 12.7 24.5 12.7H11.8L6 16.5V8.5Z" fill="#F5F7FA"/>
  <path d="M6 19.3C6 18.47 6.67 17.8 7.5 17.8H19.5C20.33 17.8 21 18.47 21 19.3V22C21 22.83 20.33 23.5 19.5 23.5H11.5L6 26.8V19.3Z" fill="#8AB4FF"/>
  <circle cx="24.2" cy="20.6" r="2.6" fill="#8AB4FF"/>
</svg>`

export default function Icon() {
  const markUri = `data:image/svg+xml;base64,${Buffer.from(MARK).toString('base64')}`
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          background: '#050608',
        }}
      >
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={markUri} width={380} height={380} alt="" />
      </div>
    ),
    { ...size },
  )
}
