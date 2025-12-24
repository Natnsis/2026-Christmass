"use client";

import dynamic from 'next/dynamic';

const ReactSnowfall = dynamic(() => import('react-snowfall'), {
  ssr: false,
});

export default function SnowfallClient() {
  return (
    <ReactSnowfall
      color="rgba(255, 255, 255, 0.8)"
      snowflakeCount={100}
      style={{ pointerEvents: 'none' }}
    />
  );
}
