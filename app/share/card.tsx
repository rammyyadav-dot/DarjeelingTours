export function card(heading: string, label: string) {
  return <div style={{ display: "flex", flexDirection: "column", width: "100%", height: "100%", background: "#ddf1f1", color: "#102644", padding: "60px 78px" }}>
    <svg width="1200" height="630" viewBox="0 0 1200 630" style={{ position: "absolute", top: 0, left: 0 }}>
      <circle cx="1010" cy="291" r="111" fill="#ffb46e"/>
      <path d="M0 455L166 363L348 450L590 345L680 390L857 248L974 365L1100 293L1200 370V630H0Z" fill="#86b8ce"/>
      <path d="M730 350L857 248L948 339L876 303L854 326L830 301Z" fill="#fffafa"/>
      <path d="M0 416L134 442L310 395L524 480L730 379L837 425L1200 343V630H0Z" fill="#427995"/>
      <path d="M0 461Q260 430 560 520Q760 553 1200 370V630H0Z" fill="#175361"/>
      <path d="M0 482Q295 475 517 548Q760 625 1200 468V630H0Z" fill="#102644"/>
    </svg>
    <div style={{ fontSize: 30, letterSpacing: 5, fontWeight: 700 }}>DARJEELING TOURS</div>
    <div style={{ marginTop: 54, fontWeight: 700, lineHeight: 1.05, letterSpacing: -3, fontSize: heading.length > 23 ? 59 : heading.length > 16 ? 74 : 96 }}>{heading}</div>
    <div style={{ marginTop: 23, fontSize: 34 }}>{label}</div>
  </div>
}
