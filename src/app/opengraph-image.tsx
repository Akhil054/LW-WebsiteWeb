import { ImageResponse } from 'next/og';
import { SITE } from '@/config/site';
import { COMPANY } from '@/data/common/company';
import { HOME_PAGE } from '@/data/pages/home';

export const alt = SITE.ogImageAlt;
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const OpengraphImage = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: 72,
        color: '#F8FAFC',
        backgroundColor: '#0B1120',
        backgroundImage:
          'radial-gradient(60% 70% at 85% 10%, rgba(6,89,133,0.5), transparent 70%), radial-gradient(50% 60% at 10% 0%, rgba(0,113,189,0.45), transparent 70%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <svg width="68" height="68" viewBox="0 0 144 144">
          <path d="M66.5 77H85L66.5 95.5Z" fill="#065985" />
          <path d="M90 77H108L66.5 118.5V100.5Z" fill="#065985" />
          <path d="M113 77H131L67 141H66.5V123.5Z" fill="#065985" />
          <path d="M15 2H28V101L15 88Z" fill="#0071BD" />
          <path d="M32 2H46V119L32 105Z" fill="#0071BD" />
          <path d="M50 2H67V141L50 124Z" fill="#0071BD" />
        </svg>
        <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>{COMPANY.shortName}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div
          style={{
            fontSize: 66,
            fontWeight: 800,
            lineHeight: 1.08,
            letterSpacing: -2,
          }}
        >
          {HOME_PAGE.hero.title}
        </div>
        <div style={{ fontSize: 28, color: '#94A3B8' }}>{HOME_PAGE.hero.eyebrow}</div>
      </div>
      <div
        style={{
          height: 6,
          width: 220,
          borderRadius: 3,
          backgroundImage: 'linear-gradient(90deg, #0071BD, #065985, #06B6D4)',
        }}
      />
    </div>,
    size
  );

export default OpengraphImage;
