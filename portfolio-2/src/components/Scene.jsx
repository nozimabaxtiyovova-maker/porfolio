// Deraza yonidagi burchak, qo‘lda chizilgan. Yorug‘lik chapdagi chiroqdan tushadi, soyalar o‘ngda.
const C = {
  forest: '#1f3d33',
  night: '#152b24',
  mint: '#f5f9f5',
  sage: '#b9cfc0',
  leaf: '#4f7a63',
  leafLight: '#7fa58c',
  apricot: '#f2a27a',
  clay: '#d97b55',
  butter: '#f6d57e',
  wood: '#c8915f',
  woodLight: '#e0b080',
  woodDark: '#9d6a42',
  fur: '#eea468',
  furShade: '#d8844b',
  furDark: '#b96a38',
  cream: '#fdeeda',
  creamShade: '#efd3b4',
}

// noutbukdagi kod: [matn, rang, chekinish]
const code = [
  ['<main>', C.apricot, 0],
  ['<h1>', C.butter, 1],
  ['Salom!', C.mint, 2],
  ['</h1>', C.butter, 1],
  ['<button>', C.butter, 1],
  ['Boshlash', C.mint, 2],
  ['</button>', C.butter, 1],
  ['</main>', C.apricot, 0],
]

const later = (s) => ({ animationDelay: `${s}s` })

// barg: uchi o‘tkir, o‘rtasida tomiri
function Leaf({ x, y, r, s = 1, fill = C.leaf }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0C10 -16 32 -18 46 0C32 18 10 16 0 0Z" fill={fill} />
      <path d="M2 0H34" stroke={C.mint} strokeOpacity=".35" strokeWidth="1.6" strokeLinecap="round" />
    </g>
  )
}

// uxlayotgan mushuk; (0,0) — stol ustidagi chap nuqta
function Cat() {
  const body = 'M58 0C24 0 16-22 24-52C40-112 100-148 172-142C248-136 300-86 300-42C300-12 280 0 244 0Z'
  return (
    <g>
      <ellipse cx="166" cy="2" rx="166" ry="11" fill={C.forest} opacity=".22" />

      {/* gavda */}
      <path d={body} fill={C.fur} />
      <clipPath id="gavda">
        <path d={body} />
      </clipPath>
      <g clipPath="url(#gavda)">
        {/* o‘ng tomondagi soya */}
        <path d="M208-150C282-118 296-60 262 4H320V-150Z" fill={C.furShade} />
        {/* orqadagi yo‘llar */}
        <g fill={C.furDark}>
          <path d="M148-148C154-122 150-106 140-92C166-104 176-124 176-148Z" />
          <path d="M194-146C204-120 202-102 192-86C220-98 230-118 224-142Z" />
          <path d="M242-128C248-104 242-88 230-74C262-80 278-96 276-112Z" />
          <path d="M282-90C280-70 270-60 254-52C280-46 300-54 304-66Z" />
        </g>
        {/* bosh ostidagi soya */}
        <ellipse cx="104" cy="-52" rx="88" ry="78" fill={C.furDark} opacity=".35" />
      </g>
      {/* orqa oyoq chizig‘i */}
      <path d="M196-12C190-54 224-82 260-68" fill="none" stroke={C.furDark} strokeWidth="4" strokeLinecap="round" />

      {/* bosh */}
      <g transform="translate(92 -62) rotate(-9)">
        <g fill="none" stroke={C.furDark} strokeWidth="5" strokeLinejoin="round" opacity=".6">
          <path d="M-58-14C-62-42-60-66-54-72C-48-76-28-62-12-46M14-48C28-66 48-80 55-76C61-72 62-46 58-14" />
          <path d="M0-54C40-54 66-30 67 2C76 12 72 20 62 22C54 42 32 52 0 52C-32 52-54 42-62 22C-72 20-76 12-67 2C-66-30-40-54 0-54Z" />
        </g>
        {/* quloqlar */}
        <path d="M-58-14C-62-42-60-66-54-72C-48-76-28-62-12-46Z" fill={C.fur} />
        <path d="M-50-26C-52-42-51-54-48-60C-42-60-33-52-25-44Z" fill={C.apricot} />
        <path d="M14-48C28-66 48-80 55-76C61-72 62-46 58-14Z" fill={C.fur} />
        <path d="M27-45C36-55 45-64 50-64C53-58 53-46 51-30Z" fill={C.apricot} />
        {/* yuz */}
        <path d="M0-54C40-54 66-30 67 2C76 12 72 20 62 22C54 42 32 52 0 52C-32 52-54 42-62 22C-72 20-76 12-67 2C-66-30-40-54 0-54Z" fill={C.fur} />
        {/* peshona yo‘llari */}
        <g fill={C.furDark}>
          <path d="M-5-54C-4-42-2-34 0-28C2-34 4-42 5-54Z" />
          <path d="M-27-50C-23-41-18-35-14-32C-13-38-13-45-15-53Z" />
          <path d="M27-50C23-41 18-35 14-32C13-38 13-45 15-53Z" />
          <path d="M-66 0C-56 2-49 5-45 9C-52 11-60 11-68 10Z" />
          <path d="M66 0C56 2 49 5 45 9C52 11 60 11 68 10Z" />
        </g>
        {/* tumshuq va iyak */}
        <path d="M0 14C8 8 30 10 33 25C35 42 16 50 0 50C-16 50-35 42-33 25C-30 10-8 8 0 14Z" fill={C.cream} />
        {/* yumuq ko‘zlar */}
        <g fill="none" stroke={C.forest} strokeWidth="4" strokeLinecap="round">
          <path d="M-42-2q12 12 26 1" />
          <path d="M16-1q14 11 26-1" />
        </g>
        <ellipse cx="-44" cy="15" rx="10" ry="6" fill={C.clay} opacity=".4" />
        <ellipse cx="44" cy="15" rx="10" ry="6" fill={C.clay} opacity=".4" />
        {/* burun va og‘iz */}
        <path d="M-8 17Q0 13 8 17Q5 25 0 27Q-5 25-8 17Z" fill="#c85f4d" />
        <path d="M0 27v5M0 32q-6 8-14 2M0 32q6 8 14 2" fill="none" stroke={C.forest} strokeWidth="2.4" strokeLinecap="round" />
        {/* mo‘ylov */}
        <g fill="none" stroke={C.mint} strokeWidth="1.8" strokeLinecap="round">
          <path d="M-26 26C-46 22-66 24-86 30M-26 33C-44 34-60 40-74 48" />
          <path d="M26 26C46 22 66 24 86 30M26 33C44 34 60 40 74 48" />
        </g>
      </g>

      {/* dum: oldindan o‘rab turadi */}
      <path d="M266-66C322-38 324 16 244 17C206 18 176 14 152 8C134 3 138-17 156-16C182-13 208-11 242-13C280-15 290-32 258-50C248-60 254-70 266-66Z" fill={C.furShade} />
      <clipPath id="dum">
        <path d="M266-66C322-38 324 16 244 17C206 18 176 14 152 8C134 3 138-17 156-16C182-13 208-11 242-13C280-15 290-32 258-50C248-60 254-70 266-66Z" />
      </clipPath>
      <g clipPath="url(#dum)">
        <path d="M120-30H186C176-12 178 6 190 26H120Z" fill={C.cream} />
        <path d="M262-20l18 40M230-20l6 42" stroke={C.furDark} strokeWidth="11" />
      </g>
      <path d="M262-46C290-30 280-15 242-13C208-11 182-13 156-16" fill="none" stroke={C.furDark} strokeWidth="3" strokeLinecap="round" opacity=".6" />

      {/* iyak ostidagi panja */}
      <path d="M62-2C62-20 80-26 100-25C124-24 138-14 136-2C134 6 64 6 62-2Z" fill={C.cream} />
      <path d="M108-12q4 6 1 14M122-10q4 5 2 11" fill="none" stroke={C.creamShade} strokeWidth="3" strokeLinecap="round" />
    </g>
  )
}

export default function Scene({ label, className }) {
  return (
    <svg viewBox="44 56 956 724" preserveAspectRatio="xMaxYMax meet" role="img" aria-label={label} className={`max-lg:overflow-hidden lg:overflow-visible ${className}`}>
      {/* deraza va devordagi soyasi */}
      <rect x="578" y="96" width="388" height="394" rx="34" fill={C.forest} opacity=".08" />
      <g>
        <rect x="556" y="78" width="388" height="394" rx="34" fill={C.mint} />
        <clipPath id="oyna">
          <rect x="576" y="98" width="348" height="354" rx="18" />
        </clipPath>
        <g clipPath="url(#oyna)">
          <path d="M576 98h348v354H576z" fill="#fbe7ae" />
          <circle cx="840" cy="196" r="44" fill={C.apricot} />
          <g fill={C.mint}>
            <path d="M620 186a20 20 0 0 1 30-17a28 28 0 0 1 50 5a18 18 0 0 1 8 34h-82a14 14 0 0 1-6-22z" />
          </g>
          <path d="M576 336C630 270 694 262 752 310C806 262 870 262 924 296V452H576Z" fill="#9dbda6" />
          <path d="M576 372C640 336 706 344 772 390C830 356 884 352 924 362V452H576Z" fill={C.leaf} />
          <path d="M576 424C660 392 734 410 800 434C848 414 892 412 924 418V452H576Z" fill="#3b6450" />
        </g>
        <path d="M750 98v354M576 268h348" stroke={C.mint} strokeWidth="12" />
        <rect x="536" y="462" width="428" height="24" rx="12" fill={C.mint} />
        <rect x="548" y="486" width="404" height="9" rx="4.5" fill={C.forest} opacity=".14" />
      </g>

      {/* chiroq: sim, qalpoq va nur */}
      <path d="M262 190H368L548 594H82Z" fill={C.butter} opacity=".26" />
      <path d="M315-60V118" stroke={C.forest} strokeWidth="5" />
      <rect x="301" y="112" width="28" height="22" rx="7" fill={C.night} />
      <path d="M244 192C244 150 276 128 315 128S386 150 386 192Z" fill={C.forest} />
      <path d="M315 128C354 128 386 150 386 192H350C350 160 338 138 315 128Z" fill={C.night} />
      <path d="M262 176C268 156 280 146 294 141" fill="none" stroke={C.leafLight} strokeWidth="7" strokeLinecap="round" />
      <ellipse cx="315" cy="192" rx="71" ry="7" fill={C.butter} />

      {/* osilgan o‘simlik */}
      <g>
        <path d="M486-60L452 122M486-60L520 122M486-60V122" fill="none" stroke={C.forest} strokeWidth="2.5" />
        <path d="M466 128C436 150 440 196 420 232M502 128C530 160 516 216 534 262" fill="none" stroke={C.leaf} strokeWidth="4" strokeLinecap="round" />
        <Leaf x={446} y={146} r={160} s={0.7} />
        <Leaf x={438} y={180} r={20} s={0.62} fill={C.leafLight} />
        <Leaf x={430} y={208} r={150} s={0.62} />
        <Leaf x={420} y={232} r={80} s={0.6} fill={C.leafLight} />
        <Leaf x={515} y={150} r={10} s={0.7} fill={C.leafLight} />
        <Leaf x={522} y={186} r={165} s={0.62} />
        <Leaf x={522} y={222} r={30} s={0.66} />
        <Leaf x={534} y={262} r={105} s={0.6} fill={C.leafLight} />
        <Leaf x={478} y={122} r={-125} s={0.8} />
        <Leaf x={492} y={122} r={-65} s={0.9} fill={C.leafLight} />
        <path d="M446 120h80l-10 46a14 14 0 0 1-14 11h-32a14 14 0 0 1-14-11z" fill={C.apricot} />
        <path d="M498 120h28l-10 46a14 14 0 0 1-14 11h-12c14-12 12-34 8-57z" fill={C.clay} />
        <rect x="440" y="114" width="92" height="14" rx="7" fill={C.apricot} />
      </g>

      {/* stol (o‘ngda ekran chetigacha) */}
      <path d="M64 636h34l-9 204H73z" fill={C.woodDark} />
      <path d="M900 636h34l-9 204H909z" fill={C.woodDark} />
      <g>
        <rect x="640" y="630" width="250" height="76" rx="14" fill={C.wood} />
        <path d="M640 630h250v16H640z" fill={C.woodDark} opacity=".55" />
        <rect x="737" y="666" width="56" height="12" rx="6" fill={C.woodDark} />
      </g>
      <rect x="30" y="582" width="2400" height="52" rx="22" fill={C.wood} />
      <rect x="30" y="582" width="2400" height="24" rx="12" fill={C.woodLight} />
      <path d="M90 619h170M330 624h90M560 618h230M850 623h180" stroke={C.woodDark} strokeWidth="3" strokeLinecap="round" opacity=".5" />

      {/* stol ustidagi soyalar */}
      <g fill={C.forest} opacity=".2">
        <ellipse cx="136" cy="595" rx="92" ry="7" />
        <ellipse cx="238" cy="597" rx="36" ry="5" />
        <ellipse cx="478" cy="596" rx="212" ry="8" />
      </g>

      {/* kitoblar */}
      <g>
        <rect x="56" y="562" width="152" height="32" rx="6" fill={C.forest} />
        <path d="M76 568h128v20H76z" fill={C.mint} />
        <rect x="68" y="532" width="138" height="30" rx="6" fill={C.apricot} />
        <path d="M68 538h120v18H68z" fill={C.mint} />
        <rect x="60" y="506" width="132" height="26" rx="6" fill={C.leaf} />
        <path d="M80 512h108v14H80z" fill={C.mint} />
        <path d="M60 506h24v26H60z" fill={C.forest} opacity=".25" />
      </g>

      {/* novdali guldon */}
      <g>
        <g fill="none" stroke={C.forest} strokeWidth="4" strokeLinecap="round">
          <path d="M122 440C112 380 84 344 66 296" />
          <path d="M126 440C130 372 148 320 160 262" />
          <path d="M128 440C150 394 180 376 208 356" />
        </g>
        <Leaf x={66} y={296} r={-112} s={0.8} />
        <Leaf x={80} y={330} r={-165} s={0.82} fill={C.leafLight} />
        <Leaf x={84} y={334} r={-48} s={0.76} />
        <Leaf x={104} y={380} r={-170} s={0.72} />
        <Leaf x={160} y={262} r={-78} s={0.86} fill={C.leafLight} />
        <Leaf x={150} y={306} r={-145} s={0.74} />
        <Leaf x={148} y={314} r={-30} s={0.82} fill={C.leafLight} />
        <Leaf x={134} y={378} r={-18} s={0.66} />
        <Leaf x={208} y={356} r={-28} s={0.74} />
        <Leaf x={176} y={378} r={38} s={0.66} fill={C.leafLight} />
        <path d="M108 428h34v14c22 8 30 28 24 46c-5 14-16 18-41 18s-36-4-41-18c-6-18 2-38 24-46z" fill={C.mint} />
        <path d="M133 442c22 8 30 28 24 46c-4 12-12 17-28 18c18-16 18-42 4-64z" fill={C.sage} />
        <rect x="104" y="424" width="42" height="10" rx="5" fill={C.mint} />
        <path d="M87 474c22 7 54 7 76 0" fill="none" stroke={C.apricot} strokeWidth="6" />
      </g>

      {/* krujka */}
      <g>
        <path d="M259 544c32-4 32 36 0 34" fill="none" stroke={C.apricot} strokeWidth="9" />
        <path d="M212 532h52v46a16 16 0 0 1-16 16h-20a16 16 0 0 1-16-16z" fill={C.apricot} />
        <path d="M248 532h16v46a16 16 0 0 1-16 16h-8c10-14 10-40 8-62z" fill={C.clay} />
        <path d="M212 550h52v10h-52z" fill={C.butter} />
        <ellipse cx="238" cy="532" rx="26" ry="5" fill={C.night} />
        <path d="M229 518c-10-12 10-18 0-34M248 514c-8-9 8-14 0-25" fill="none" stroke={C.mint} strokeWidth="4.5" strokeLinecap="round" />
      </g>

      {/* noutbuk */}
      <g>
        <rect x="290" y="326" width="376" height="248" rx="18" fill={C.night} />
        <rect x="303" y="339" width="350" height="222" rx="7" fill="#21473a" />
        <circle cx="478" cy="332.5" r="2.5" fill={C.leafLight} />
        <g className="font-code" fontSize="13">
          {code.map(([text, color, indent], i) => (
            <text key={i} x={316 + indent * 13} y={365 + i * 24} fill={color} className="typed" style={later(0.3 + i * 0.35)}>
              {text}
            </text>
          ))}
        </g>
        {/* kodning natijasi */}
        <g className="built" style={later(0.6)}>
          <rect x="462" y="348" width="182" height="204" rx="8" fill={C.mint} />
          <circle cx="478" cy="363" r="6" fill={C.apricot} />
          <path d="M592 363h14M614 363h18" stroke={C.forest} strokeWidth="4" strokeLinecap="round" />
        </g>
        <rect x="476" y="385" width="104" height="14" rx="7" fill={C.forest} className="built" style={later(1.3)} />
        <rect x="476" y="408" width="74" height="8" rx="4" fill={C.sage} className="built" style={later(1.6)} />
        <rect x="476" y="428" width="70" height="22" rx="11" fill={C.apricot} className="built" style={later(2.3)} />
        <g className="built" style={later(2.9)}>
          <rect x="476" y="466" width="154" height="72" rx="10" fill="#fbe7ae" />
          <circle cx="604" cy="486" r="10" fill={C.apricot} />
          <path d="M476 522c26-30 52-30 74-8c24-22 52-18 80 0v14a10 10 0 0 1-10 10H486a10 10 0 0 1-10-10z" fill={C.leaf} />
        </g>
        {/* asos */}
        <path d="M262 574h432l-6 10q-6 10-18 10H286q-12 0-18-10z" fill={C.sage} />
        <path d="M262 574h432v5H262z" fill={C.mint} />
        <path d="M440 574h76q-3 9-12 9h-52q-9 0-12-9z" fill="#94b09e" />
      </g>

      {/* mushuk */}
      <g transform="translate(692 595) scale(0.93)">
        <Cat />
        <g fill="none" stroke={C.mint} strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M28-172h16l-16 18h16" />
          <path d="M8-206h11l-11 13h11" />
        </g>
      </g>
    </svg>
  )
}
