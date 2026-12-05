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
          'radial-gradient(60% 70% at 85% 10%, rgba(124,58,237,0.45), transparent 70%), radial-gradient(50% 60% at 10% 0%, rgba(79,70,229,0.4), transparent 70%)',
      }}
    >
      <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
        <div
          style={{
            width: 64,
            height: 64,
            borderRadius: 18,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            backgroundImage: 'linear-gradient(135deg, #4F46E5, #7C3AED)',
            fontSize: 30,
            fontWeight: 800,
          }}
        >
          LW
        </div>
        <div style={{ fontSize: 36, fontWeight: 800, letterSpacing: -1 }}>{COMPANY.shortName}</div>
      </div>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 24 }}>
        <div style={{ fontSize: 66, fontWeight: 800, lineHeight: 1.08, letterSpacing: -2 }}>
          {HOME_PAGE.hero.title}
        </div>
        <div style={{ fontSize: 28, color: '#94A3B8' }}>{HOME_PAGE.hero.eyebrow}</div>
      </div>
      <div
        style={{
          height: 6,
          width: 220,
          borderRadius: 3,
          backgroundImage: 'linear-gradient(90deg, #4F46E5, #7C3AED, #06B6D4)',
        }}
      />
    </div>,
    size
  );

export default OpengraphImage;
