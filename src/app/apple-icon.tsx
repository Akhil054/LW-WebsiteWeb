import { readFileSync } from 'node:fs';
import path from 'node:path';
import { ImageResponse } from 'next/og';

export const size = { width: 180, height: 180 };
export const contentType = 'image/png';

const ICON_DATA_URI = `data:image/png;base64,${readFileSync(
  path.join(process.cwd(), 'src/app/icon.png')
).toString('base64')}`;

const AppleIcon = () =>
  new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        backgroundColor: '#0B1120',
      }}
    >
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img src={ICON_DATA_URI} alt="" width={144} height={144} />
    </div>,
    size
  );

export default AppleIcon;
