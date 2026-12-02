// Logos SVG da MV Trainer (todas usam currentColor, exceto a grande central)

/** Ícone de halteres + monograma MV (usado no rodapé). */
export function LogoIcone({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 165 100" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <IconeHalteresMV />
    </svg>
  )
}

/** Logo horizontal pequena: ícone + "TRAINER / MÉTODO DERRETE". */
export function LogoMini({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 320 115" fill="none" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
      <IconeHalteresMV />
      <text x="172" y="54" fill="currentColor" fontFamily="'Oswald', sans-serif" fontWeight="700" fontSize="33" letterSpacing="3">
        TRAINER
      </text>
      <text x="173" y="76" fill="currentColor" fontFamily="'Oswald', sans-serif" fontWeight="700" fontSize="16.5" letterSpacing="1.5">
        MÉTODO DERRETE
      </text>
    </svg>
  )
}

function IconeHalteresMV() {
  return (
    <>
      {/* Haltere esquerdo */}
      <rect x="6" y="34" width="7" height="32" rx="3.5" fill="currentColor" />
      <rect x="16" y="25" width="9" height="50" rx="4.5" fill="currentColor" />
      <rect x="28" y="16" width="11" height="68" rx="5" fill="currentColor" />
      <rect x="39" y="45" width="10" height="10" fill="currentColor" />
      {/* Arcos + monograma MV */}
      <path d="M76 14C58 17 47 32 47 50C47 68 58 83 76 86" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M90 14C108 17 119 32 119 50C119 68 108 83 90 86" stroke="currentColor" strokeWidth="5.5" strokeLinecap="round" />
      <path d="M61 68V30L83 54L105 30V49L85 70" stroke="currentColor" strokeWidth="7" strokeLinecap="round" strokeLinejoin="round" />
      {/* Haltere direito */}
      <rect x="117" y="45" width="10" height="10" fill="currentColor" />
      <rect x="127" y="16" width="11" height="68" rx="5" fill="currentColor" />
      <rect x="141" y="25" width="9" height="50" rx="4.5" fill="currentColor" />
      <rect x="153" y="34" width="7" height="32" rx="3.5" fill="currentColor" />
    </>
  )
}

/** Logo grande central do topo (branca, com gotas no "D"). */
export function LogoGrande({ className = '' }) {
  return (
    <svg className={className} viewBox="0 0 460 275" fill="none" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="MV Trainer Método Derrete">
      {/* Haltere esquerdo */}
      <path d="M44 86C44 81.5 47.5 78 52 78H56C58.5 78 60 80 60 82.5V127.5C60 130 58.5 132 56 132H52C47.5 132 44 128.5 44 124V86Z" fill="white" />
      <path d="M65 70C65 64.5 69.5 60 75 60H81C84 60 86 62.5 86 65.5V144.5C86 147.5 84 150 81 150H75C69.5 150 65 145.5 65 140V70Z" fill="white" />
      <path d="M92 54C92 47.5 97.5 42 104 42H113C117 42 120 45 120 49V161C120 165 117 168 113 168H104C97.5 168 92 162.5 92 156V54Z" fill="white" />
      <rect x="120" y="97" width="22" height="16" fill="white" />

      {/* Arcos do emblema central */}
      <path d="M214 34C175 40 148 70 148 105C148 140 175 170 214 176" stroke="white" strokeWidth="11" strokeLinecap="round" />
      <path d="M246 34C285 40 312 70 312 105C312 140 285 170 246 176" stroke="white" strokeWidth="11" strokeLinecap="round" />

      {/* Monograma MV */}
      <path d="M179 144V62L230 116L281 62V104L235 151" stroke="white" strokeWidth="15.5" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M218 133L254 96" stroke="#111111" strokeWidth="5" />

      {/* Haltere direito */}
      <rect x="318" y="97" width="22" height="16" fill="white" />
      <path d="M340 49C340 45 343 42 347 42H356C362.5 42 368 47.5 368 54V156C368 162.5 362.5 168 356 168H347C343 168 340 165 340 161V49Z" fill="white" />
      <path d="M374 65.5C374 62.5 376 60 379 60H385C390.5 60 395 64.5 395 70V140C395 145.5 390.5 150 385 150H379C376 150 374 147.5 374 144.5V65.5Z" fill="white" />
      <path d="M400 82.5C400 80 401.5 78 404 78H408C412.5 78 416 81.5 416 86V124C416 128.5 412.5 132 408 132H404C401.5 132 400 130 400 127.5V82.5Z" fill="white" />

      {/* TRAINER */}
      <text x="230" y="218" textAnchor="middle" fill="white" fontFamily="'Oswald', sans-serif" fontWeight="700" fontSize="50" letterSpacing="11">
        TRAINER
      </text>

      {/* MÉTODO DERRETE + gotas */}
      <text x="230" y="253" textAnchor="middle" fill="white" fontFamily="'Oswald', sans-serif" fontWeight="700" fontSize="28" letterSpacing="4">
        MÉTODO DERRETE
      </text>
      <path d="M236 252C236 252 236 264 238 264C240 264 240 254 242 254C244 254 244 267 246 267C248 267 248 256 250 256C252 256 252 262 254 262C255.5 262 255.5 252 255.5 252H236Z" fill="white" />
    </svg>
  )
}
