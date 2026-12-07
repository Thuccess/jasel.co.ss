import { ImageResponse } from 'next/og';
export const alt =
  'JASEL COMPANY — Building Businesses. Developing Leaders. Creating Opportunities.';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';
export default function OpenGraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#062d59',
        color: 'white',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'center',
        padding: 80,
        borderBottom: '15px solid #dfa00b',
      }}
    >
      <div style={{ fontSize: 24, color: '#f6cf69', marginBottom: 40 }}>
        JASEL COMPANY · JUBA, SOUTH SUDAN
      </div>
      <div style={{ fontSize: 64 }}>Building Businesses.</div>
      <div style={{ fontSize: 64, color: '#f6cf69' }}>Developing Leaders.</div>
      <div style={{ fontSize: 64 }}>Creating Opportunities.</div>
    </div>,
    size,
  );
}
