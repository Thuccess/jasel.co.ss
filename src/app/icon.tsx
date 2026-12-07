import { ImageResponse } from 'next/og';
export const size = { width: 64, height: 64 };
export const contentType = 'image/png';
export default function Icon() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        background: '#031c3f',
        color: '#f6cf69',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        fontSize: 50,
        fontWeight: 700,
      }}
    >
      J
    </div>,
    size,
  );
}
