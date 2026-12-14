import { ImageResponse } from 'next/og';

export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export const alt = 'Sabbella Vaishnavi: software engineering, backend and AI/ML';

export default function Image() {
  return new ImageResponse(
    <div style={{ width: '100%', height: '100%', display: 'flex', flexDirection: 'column', justifyContent: 'center', padding: 90, background: 'linear-gradient(120deg,#090b14 55%,#231d55)', color: '#f1f3ff' }}>
      <div style={{ fontSize: 88 }}>Sabbella Vaishnavi</div>
      <div style={{ fontSize: 34, color: '#45d6f0', marginTop: 24 }}>Software Engineering · Backend · AI/ML</div>
    </div>, size);
}
