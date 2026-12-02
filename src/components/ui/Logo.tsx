/**
 * Logo.tsx — the BizEazy mark (gold and green ribbon "BE") on the brand slate tile.
 * public/logo-tile.png, public/favicon.svg and public/apple-touch-icon.png are the same artwork.
 */
import React from 'react';

export function LogoMark({ className = 'w-9 h-9', title = 'BizEazy' }: { className?: string; title?: string }) {
  return <img src="/logo-tile.png" alt={title} className={`${className} rounded-[22%]`} />;
}
