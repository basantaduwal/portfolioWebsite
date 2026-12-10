import { ImageResponse } from 'next/og';

export const runtime = 'edge';
export const alt = 'Basanta Duwal — Full-Stack & Frontend Web Developer Portfolio';
export const size = {
  width: 1200,
  height: 630,
};
export const contentType = 'image/png';

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: '64px 72px',
          backgroundColor: '#050505',
          backgroundImage:
            'radial-gradient(circle at 88% 18%, rgba(242, 183, 5, 0.22), transparent 46%)',
          color: '#FFFFFF',
          fontFamily: 'system-ui, sans-serif',
        }}
      >
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            fontSize: '18px',
            letterSpacing: '0.18em',
            textTransform: 'uppercase',
            color: 'rgba(255,255,255,0.58)',
          }}
        >
          <span>Kamalbinayak, Bhaktapur · BSc (Hons) IT</span>
          <span style={{ color: '#F2B705' }}>Portfolio 2026</span>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          <div
            style={{
              fontSize: '76px',
              fontWeight: 700,
              letterSpacing: '-0.03em',
              lineHeight: 1.02,
            }}
          >
            Basanta Duwal
          </div>
          <div
            style={{
              fontSize: '30px',
              fontWeight: 500,
              color: '#F2B705',
            }}
          >
            Full-Stack & Frontend Web Developer
          </div>
          <div
            style={{
              fontSize: '24px',
              lineHeight: 1.45,
              color: 'rgba(255,255,255,0.75)',
              maxWidth: '880px',
            }}
          >
            Building responsive web applications with React, Next.js, Node.js,
            Express.js, and MongoDB.
          </div>
        </div>

        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            paddingTop: '28px',
            borderTop: '1px solid rgba(255,255,255,0.14)',
            fontSize: '20px',
            color: 'rgba(255,255,255,0.65)',
          }}
        >
          <span>Mini Daraz · Codelecta · Gaming Library</span>
          <span style={{ color: '#FFFFFF' }}>basantaduwal10@gmail.com</span>
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
