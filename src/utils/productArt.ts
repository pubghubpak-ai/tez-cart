/**
 * Studio-grade inline SVG product artwork & angle generator.
 * Guarantees crisp 4:3 product visuals with zero external network failures.
 */

export type ProductVisualKind =
  | 'smartphone'
  | 'earbuds'
  | 'powerbank'
  | 'lawn'
  | 'kurta'
  | 'sneakers'
  | 'smartwatch'
  | 'speaker'
  | 'camera'
  | 'airfryer'
  | 'kettle'
  | 'cookware'
  | 'serum'
  | 'trimmer'
  | 'perfume'
  | 'dumbbells'
  | 'yogamat'
  | 'cricketbat';

interface StudioRenderOptions {
  kind: ProductVisualKind;
  title: string;
  subtitle: string;
  accent: string;
  secondary: string;
  angle: 1 | 2 | 3;
}

function escapeXml(str: string): string {
  return str
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&apos;');
}

function renderIllustration(kind: ProductVisualKind, accent: string, secondary: string, angle: 1 | 2 | 3): string {
  const rotate = angle === 2 ? 'rotate(-8 400 280)' : angle === 3 ? 'scale(0.92) translate(34 22)' : '';
  const wrap = (inner: string) => `<g transform="${rotate}">${inner}</g>`;

  switch (kind) {
    case 'smartphone':
      return wrap(`
        <rect x="310" y="95" width="180" height="340" rx="28" fill="#0F172A" stroke="#334155" stroke-width="4"/>
        <rect x="320" y="107" width="160" height="316" rx="20" fill="url(#screenGrad)"/>
        <circle cx="400" cy="122" r="5" fill="#0F172A"/>
        <rect x="336" y="160" width="128" height="72" rx="12" fill="white" fill-opacity="0.16"/>
        <text x="352" y="195" fill="white" font-family="sans-serif" font-size="16" font-weight="700">6.5" sAMOLED</text>
        <text x="352" y="216" fill="#A7F3D0" font-family="sans-serif" font-size="12">90Hz · 5000mAh</text>
        <rect x="492" y="170" width="4" height="44" rx="2" fill="#475569"/>
        <rect x="492" y="226" width="4" height="28" rx="2" fill="#475569"/>
        ${angle >= 2 ? `<rect x="260" y="135" width="76" height="145" rx="14" fill="#1E293B" stroke="#475569" stroke-width="2"/><circle cx="284" cy="162" r="10" fill="#020617" stroke="#64748B" stroke-width="2"/><circle cx="284" cy="188" r="10" fill="#020617" stroke="#64748B" stroke-width="2"/><circle cx="284" cy="214" r="8" fill="#020617" stroke="#64748B" stroke-width="2"/>` : ''}
      `);

    case 'earbuds':
      return wrap(`
        <rect x="290" y="195" width="220" height="150" rx="52" fill="#1E293B" stroke="#334155" stroke-width="3"/>
        <path d="M292 248 H508" stroke="#0F172A" stroke-width="4"/>
        <rect x="332" y="150" width="48" height="72" rx="22" fill="#0F172A" stroke="#475569" stroke-width="2"/>
        <ellipse cx="356" cy="176" rx="14" ry="18" fill="${accent}"/>
        <rect x="420" y="150" width="48" height="72" rx="22" fill="#0F172A" stroke="#475569" stroke-width="2"/>
        <ellipse cx="444" cy="176" rx="14" ry="18" fill="${accent}"/>
        <circle cx="400" cy="285" r="5" fill="#10B981"/>
        <rect x="372" y="328" width="56" height="8" rx="4" fill="#475569"/>
      `);

    case 'powerbank':
      return wrap(`
        <rect x="285" y="125" width="230" height="315" rx="24" fill="#1E293B" stroke="#334155" stroke-width="4"/>
        <rect x="302" y="142" width="196" height="281" rx="16" fill="#0F172A"/>
        <rect x="332" y="175" width="136" height="58" rx="10" fill="#020617" stroke="#334155" stroke-width="2"/>
        <text x="400" y="212" text-anchor="middle" fill="#34D399" font-family="monospace" font-size="24" font-weight="700">100%</text>
        <text x="400" y="290" text-anchor="middle" fill="#94A3B8" font-family="sans-serif" font-size="14" font-weight="600">20,000 mAh · 22.5W PD</text>
        <rect x="330" y="114" width="36" height="12" rx="4" fill="#64748B"/>
        <rect x="382" y="114" width="36" height="12" rx="4" fill="#EA580C"/>
        <rect x="434" y="114" width="36" height="12" rx="4" fill="#64748B"/>
      `);

    case 'lawn':
      return wrap(`
        <rect x="245" y="135" width="310" height="240" rx="18" fill="${accent}" stroke="#064E3B" stroke-width="2"/>
        <rect x="265" y="155" width="270" height="200" rx="10" fill="none" stroke="#FDE68A" stroke-width="2" stroke-dasharray="6 4"/>
        <path d="M295 255 Q400 175 505 255 Q400 335 295 255 Z" fill="#047857" stroke="#FCD34D" stroke-width="2"/>
        <circle cx="400" cy="255" r="28" fill="#FDE68A" fill-opacity="0.25" stroke="#FDE68A" stroke-width="2"/>
        <rect x="270" y="340" width="260" height="56" rx="10" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="2"/>
        <text x="400" y="373" text-anchor="middle" fill="#0F172A" font-family="sans-serif" font-size="14" font-weight="700">3-Piece Embroidered Lawn</text>
      `);

    case 'kurta':
      return wrap(`
        <path d="M325 118 L368 102 L400 132 L432 102 L475 118 L525 205 L485 228 L468 186 L468 410 L332 410 L332 186 L315 228 L275 205 Z" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
        <path d="M368 102 L400 132 L432 102" fill="none" stroke="${accent}" stroke-width="6" stroke-linecap="round"/>
        <rect x="394" y="132" width="12" height="110" rx="6" fill="#E2E8F0"/>
        <circle cx="400" cy="154" r="3" fill="${accent}"/>
        <circle cx="400" cy="182" r="3" fill="${accent}"/>
        <circle cx="400" cy="210" r="3" fill="${accent}"/>
      `);

    case 'sneakers':
      return wrap(`
        <path d="M210 315 C225 255 280 220 335 200 L385 245 C445 252 515 268 565 296 C585 308 588 338 565 348 L225 348 C205 348 202 332 210 315 Z" fill="#0F172A"/>
        <path d="M208 336 L576 336 L572 356 C568 364 556 368 542 368 L224 368 C210 368 202 356 208 336 Z" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="2"/>
        <path d="M315 260 L405 285 M335 242 L420 266" stroke="${accent}" stroke-width="8" stroke-linecap="round"/>
        <path d="M350 208 L392 222" stroke="#94A3B8" stroke-width="4" stroke-linecap="round"/>
      `);

    case 'smartwatch':
      return wrap(`
        <rect x="360" y="95" width="80" height="75" rx="14" fill="#334155"/>
        <rect x="360" y="340" width="80" height="75" rx="14" fill="#334155"/>
        <rect x="330" y="155" width="140" height="198" rx="34" fill="#0F172A" stroke="#64748B" stroke-width="4"/>
        <rect x="344" y="169" width="112" height="170" rx="24" fill="#020617"/>
        <circle cx="400" cy="254" r="42" fill="none" stroke="${accent}" stroke-width="7" stroke-dasharray="210 55"/>
        <text x="400" y="252" text-anchor="middle" fill="white" font-family="sans-serif" font-size="22" font-weight="700">10:09</text>
        <text x="400" y="274" text-anchor="middle" fill="#34D399" font-family="sans-serif" font-size="11">1.43" AMOLED</text>
        <rect x="472" y="218" width="8" height="32" rx="4" fill="#94A3B8"/>
      `);

    case 'speaker':
      return wrap(`
        <rect x="315" y="125" width="170" height="285" rx="28" fill="#1E293B" stroke="#334155" stroke-width="3"/>
        <rect x="325" y="155" width="150" height="225" rx="16" fill="#0F172A"/>
        <circle cx="400" cy="215" r="38" fill="#1E293B" stroke="${accent}" stroke-width="4"/>
        <circle cx="400" cy="215" r="16" fill="#334155"/>
        <circle cx="400" cy="318" r="44" fill="#1E293B" stroke="#475569" stroke-width="3"/>
        <circle cx="400" cy="318" r="18" fill="#334155"/>
        <circle cx="400" cy="140" r="4" fill="#10B981"/>
      `);

    case 'camera':
      return wrap(`
        <ellipse cx="400" cy="370" rx="95" ry="18" fill="#E2E8F0"/>
        <rect x="340" y="315" width="120" height="55" rx="14" fill="#F8FAFC" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="400" cy="235" r="88" fill="#FFFFFF" stroke="#CBD5E1" stroke-width="3"/>
        <circle cx="400" cy="235" r="54" fill="#0F172A"/>
        <circle cx="400" cy="235" r="24" fill="#1E293B" stroke="${accent}" stroke-width="3"/>
        <circle cx="392" cy="227" r="7" fill="#38BDF8" fill-opacity="0.8"/>
        <circle cx="400" cy="168" r="5" fill="#10B981"/>
      `);

    case 'airfryer':
      return wrap(`
        <rect x="285" y="115" width="230" height="310" rx="34" fill="#0F172A" stroke="#334155" stroke-width="3"/>
        <rect x="315" y="142" width="170" height="72" rx="14" fill="#1E293B"/>
        <text x="400" y="185" text-anchor="middle" fill="#F97316" font-family="monospace" font-size="26" font-weight="700">180°C</text>
        <rect x="302" y="242" width="196" height="158" rx="20" fill="#1E293B" stroke="#475569" stroke-width="2"/>
        <rect x="382" y="268" width="36" height="92" rx="10" fill="#CBD5E1"/>
      `);

    case 'kettle':
      return wrap(`
        <rect x="295" y="385" width="210" height="24" rx="10" fill="#1E293B"/>
        <path d="M315 170 L475 170 L490 385 L300 385 Z" fill="#E2E8F0" stroke="#94A3B8" stroke-width="3"/>
        <path d="M475 200 C535 200 540 315 485 325" fill="none" stroke="#1E293B" stroke-width="18" stroke-linecap="round"/>
        <path d="M315 170 L275 198 L312 225 Z" fill="#CBD5E1" stroke="#94A3B8" stroke-width="2"/>
        <rect x="330" y="142" width="130" height="28" rx="8" fill="#0F172A"/>
        <rect x="384" y="218" width="22" height="120" rx="8" fill="#0F172A"/>
        <rect x="389" y="232" width="12" height="92" rx="4" fill="#38BDF8" fill-opacity="0.65"/>
      `);

    case 'cookware':
      return wrap(`
        <ellipse cx="365" cy="255" rx="115" ry="38" fill="#334155"/>
        <path d="M250 255 L268 355 C270 375 460 375 462 355 L480 255 Z" fill="#1E293B" stroke="#475569" stroke-width="2"/>
        <ellipse cx="365" cy="255" rx="105" ry="30" fill="#0F172A"/>
        <rect x="474" y="246" width="110" height="18" rx="9" fill="#0F172A"/>
        <ellipse cx="365" cy="236" rx="104" ry="26" fill="#E2E8F0" fill-opacity="0.35" stroke="#CBD5E1" stroke-width="2"/>
        <circle cx="365" cy="212" r="14" fill="#0F172A"/>
      `);

    case 'serum':
      return wrap(`
        <rect x="382" y="102" width="36" height="42" rx="10" fill="#0F172A"/>
        <rect x="366" y="142" width="68" height="28" rx="6" fill="#D97706"/>
        <rect x="336" y="170" width="128" height="238" rx="24" fill="#B45309" stroke="#78350F" stroke-width="2"/>
        <rect x="348" y="215" width="104" height="150" rx="8" fill="#FFFBEB"/>
        <text x="400" y="268" text-anchor="middle" fill="#0F172A" font-family="sans-serif" font-size="16" font-weight="800">VITAMIN C</text>
        <text x="400" y="294" text-anchor="middle" fill="#92400E" font-family="sans-serif" font-size="12" font-weight="600">20% SERUM</text>
        <text x="400" y="328" text-anchor="middle" fill="#64748B" font-family="sans-serif" font-size="11">30 ml / Hyaluronic</text>
      `);

    case 'trimmer':
      return wrap(`
        <rect x="364" y="104" width="72" height="36" rx="4" fill="#94A3B8"/>
        <path d="M356 140 L444 140 L432 390 C430 410 370 410 368 390 Z" fill="#0F172A" stroke="#334155" stroke-width="3"/>
        <rect x="382" y="180" width="36" height="105" rx="12" fill="#1E293B"/>
        <circle cx="400" cy="218" r="10" fill="${accent}"/>
        <rect x="388" y="338" width="24" height="6" rx="3" fill="#10B981"/>
        <rect x="388" y="352" width="24" height="6" rx="3" fill="#10B981"/>
      `);

    case 'perfume':
      return wrap(`
        <rect x="364" y="108" width="72" height="44" rx="10" fill="#B45309" stroke="#FDE68A" stroke-width="2"/>
        <rect x="382" y="152" width="36" height="22" fill="#D97706"/>
        <rect x="315" y="174" width="170" height="225" rx="22" fill="#FEF3C7" fill-opacity="0.7" stroke="#D97706" stroke-width="3"/>
        <rect x="332" y="198" width="136" height="175" rx="14" fill="#92400E" fill-opacity="0.85"/>
        <rect x="352" y="236" width="96" height="92" rx="8" fill="#FFFBEB"/>
        <text x="400" y="278" text-anchor="middle" fill="#0F172A" font-family="serif" font-size="17" font-weight="700">ROYAL OUD</text>
        <text x="400" y="302" text-anchor="middle" fill="#92400E" font-family="sans-serif" font-size="11" font-weight="600">ATTAR GIFT SET</text>
      `);

    case 'dumbbells':
      return wrap(`
        <rect x="295" y="242" width="210" height="28" rx="8" fill="#94A3B8"/>
        <rect x="242" y="182" width="26" height="148" rx="8" fill="#1E293B" stroke="#475569" stroke-width="2"/>
        <rect x="272" y="168" width="30" height="176" rx="8" fill="#0F172A" stroke="#475569" stroke-width="2"/>
        <rect x="498" y="168" width="30" height="176" rx="8" fill="#0F172A" stroke="#475569" stroke-width="2"/>
        <rect x="532" y="182" width="26" height="148" rx="8" fill="#1E293B" stroke="#475569" stroke-width="2"/>
        <rect x="360" y="240" width="80" height="32" rx="4" fill="#334155"/>
        <text x="400" y="388" text-anchor="middle" fill="#475569" font-family="sans-serif" font-size="14" font-weight="700">20 KG ADJUSTABLE SET</text>
      `);

    case 'yogamat':
      return wrap(`
        <ellipse cx="265" cy="260" rx="52" ry="94" fill="${accent}"/>
        <rect x="265" y="166" width="275" height="188" fill="${accent}"/>
        <ellipse cx="540" cy="260" rx="52" ry="94" fill="${secondary}" stroke="#064E3B" stroke-width="3"/>
        <ellipse cx="540" cy="260" rx="34" ry="64" fill="#047857"/>
        <ellipse cx="540" cy="260" rx="18" ry="34" fill="#F8FAFC"/>
        <rect x="330" y="162" width="22" height="196" rx="4" fill="#0F172A"/>
        <rect x="458" y="162" width="22" height="196" rx="4" fill="#0F172A"/>
      `);

    case 'cricketbat':
      return wrap(`
        <rect x="386" y="88" width="28" height="118" rx="10" fill="#0F172A"/>
        <path d="M358 206 L442 206 L448 416 C448 432 352 432 352 416 Z" fill="#FDE68A" stroke="#D97706" stroke-width="3"/>
        <path d="M358 270 L442 270 L444 334 L356 334 Z" fill="${accent}"/>
        <text x="400" y="308" text-anchor="middle" fill="white" font-family="sans-serif" font-size="15" font-weight="800">GRADE-A</text>
        <circle cx="496" cy="368" r="32" fill="#DC2626" stroke="#991B1B" stroke-width="2"/>
        <path d="M472 348 Q496 368 472 388 M520 348 Q496 368 520 388" fill="none" stroke="#FEF2F2" stroke-width="2" stroke-dasharray="4 3"/>
      `);
  }
}

export function buildStudioSvgUrl(opts: StudioRenderOptions): string {
  const angleLabel =
    opts.angle === 1
      ? 'Studio Front View'
      : opts.angle === 2
        ? 'Detail & Build View'
        : 'Specifications & Box';

  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <defs>
      <linearGradient id="bgGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#F8FAFC"/>
        <stop offset="100%" stop-color="#EEF2F6"/>
      </linearGradient>
      <linearGradient id="screenGrad" x1="0" y1="0" x2="1" y2="1">
        <stop offset="0%" stop-color="#065F46"/>
        <stop offset="100%" stop-color="#0F172A"/>
      </linearGradient>
      <radialGradient id="floorShadow" cx="50%" cy="50%" r="50%">
        <stop offset="0%" stop-color="#0F172A" stop-opacity="0.16"/>
        <stop offset="100%" stop-color="#0F172A" stop-opacity="0"/>
      </radialGradient>
    </defs>
    <rect width="800" height="600" fill="url(#bgGrad)"/>
    <ellipse cx="400" cy="445" rx="220" ry="34" fill="url(#floorShadow)"/>
    ${renderIllustration(opts.kind, opts.accent, opts.secondary, opts.angle)}
    <text x="40" y="535" fill="#0F172A" font-family="Plus Jakarta Sans, Inter, sans-serif" font-size="20" font-weight="700">${escapeXml(opts.title)}</text>
    <text x="40" y="562" fill="#64748B" font-family="Inter, sans-serif" font-size="14">${escapeXml(opts.subtitle)} · ${angleLabel}</text>
  </svg>`;

  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

export function buildFallbackPlaceholderUrl(label: string): string {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="800" height="600" viewBox="0 0 800 600">
    <rect width="800" height="600" fill="#F1F5F9"/>
    <rect x="330" y="210" width="140" height="120" rx="18" fill="#E2E8F0"/>
    <circle cx="375" cy="252" r="14" fill="#94A3B8"/>
    <path d="M348 310 L392 268 L420 294 L438 278 L456 310 Z" fill="#94A3B8"/>
    <text x="400" y="378" text-anchor="middle" fill="#475569" font-family="Inter, sans-serif" font-size="18" font-weight="600">${escapeXml(label || 'TezKart Product')}</text>
  </svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}
