const BlockyAvatar = ({ className = 'blocky-avatar', decorative = false }) => (
  <svg
    className={className}
    viewBox="0 0 260 400"
    role={decorative ? undefined : 'img'}
    aria-hidden={decorative ? 'true' : undefined}
    aria-labelledby={decorative ? undefined : 'avatar-title'}
  >
    {!decorative && <title id="avatar-title">Palak's original block-style developer avatar</title>}
    <ellipse cx="130" cy="382" rx="83" ry="12" fill="#11132d" opacity=".22" />
    <path d="M75 265h43v81H71zM143 265h43v81h-43z" fill="#6256c8" stroke="#18162e" strokeWidth="8" />
    <path d="M70 337h52v29H53l8-21zM141 337h52l21 29h-74z" fill="#20203f" stroke="#18162e" strokeWidth="8" strokeLinejoin="round" />
    <path d="M65 177h130v105H65z" fill="#ff786f" stroke="#18162e" strokeWidth="8" />
    <path d="M57 190l-28 16 26 70 30-13z" fill="#f35f72" stroke="#18162e" strokeWidth="8" strokeLinejoin="round" />
    <path className="avatar-wave-arm" d="M194 187l34 19-28 71-32-14z" fill="#f35f72" stroke="#18162e" strokeWidth="8" strokeLinejoin="round" />
    <path d="M104 165h53v31h-53z" fill="#b87961" stroke="#18162e" strokeWidth="7" />
    <path d="M83 69h94v104H83z" fill="#d99a78" stroke="#18162e" strokeWidth="8" />
    <path d="M73 87V56l28-28 69 1 31 34v39l-25-24-58 6-16 24z" fill="#34265c" stroke="#18162e" strokeWidth="8" strokeLinejoin="round" />
    <path d="M82 61l25-31M148 29l24 8M183 48l18 25" stroke="#684e95" strokeWidth="8" strokeLinecap="round" />
    <path d="M106 113h9M150 113h9" stroke="#18162e" strokeWidth="8" strokeLinecap="round" />
    <path d="M118 140q12 10 25 0" fill="none" stroke="#18162e" strokeWidth="6" strokeLinecap="round" />
    <path d="M101 221h58" stroke="#ffc2a8" strokeWidth="7" strokeLinecap="round" />
    <path d="M130 207v28" stroke="#18162e" strokeWidth="6" strokeLinecap="round" />
    <path d="M169 228h17v18h-17z" fill="#f6d567" stroke="#18162e" strokeWidth="4" />
    <path d="M48 233l-9 24M219 232l11 22" stroke="#ffc2a8" strokeWidth="7" strokeLinecap="round" />
  </svg>
);

export default BlockyAvatar;
