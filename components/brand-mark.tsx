export function BrandMark({ compact = false }: { compact?: boolean }) {
  return (
    <span className={`brand-lockup${compact ? " brand-lockup--compact" : ""}`} aria-label="SEYOFI Intelligent Core">
      <svg className="brand-symbol" viewBox="66 86 250 250" aria-hidden="true">
        <path fill="currentColor" d="M190 110H254A56 56 0 0 1 310 166V274A56 56 0 0 1 254 330H146A56 56 0 0 1 90 274V210H166A24 24 0 0 0 190 186Z" />
        <rect x="72" y="92" width="96" height="96" rx="26" fill="currentColor" className="brand-launch-square" />
      </svg>
      {!compact && (
        <svg className="brand-wordmark" viewBox="0 -14 532 114" role="img" aria-label="SEYOFI">
          <path fill="currentColor" fillRule="evenodd" d="M26 0H86V24H28V38H60A26 26 0 0 1 86 64V74A26 26 0 0 1 60 100H0V76H58V62H26A26 26 0 0 1 0 36V26A26 26 0 0 1 26 0ZM124 0H178V24H128V38H170V62H128V76H178V100H124A24 24 0 0 1 100 76V24A24 24 0 0 1 124 0ZM190 0H222L238 30L254 0H286L252 58V100H224V58Z M334 0H366A34 34 0 0 1 400 34V66A34 34 0 0 1 366 100H334A34 34 0 0 1 300 66V34A34 34 0 0 1 334 0ZM338 26A10 10 0 0 0 328 36V64A10 10 0 0 0 338 74H362A10 10 0 0 0 372 64V36A10 10 0 0 0 362 26ZM438 0H488V24H442V40H482V64H442V100H414V24A24 24 0 0 1 438 0ZM502 32H530V100H502Z" />
          <rect x="498" y="-12" width="30" height="30" rx="8" fill="var(--launch-coral)" />
        </svg>
      )}
    </span>
  )
}
