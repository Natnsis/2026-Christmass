type Props = { className?: string };
export type BoxColors = { body: string; lid: string; ribbon: string };

export function SantaHat({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 128 96" className={className}><path d="M14 62C18 28 42 5 68 7C98 9 116 36 116 66L103 66C102 54 98 47 92 44L94 76Z" fill="#E2384C"/><path d="M68 7C98 9 116 36 116 66L103 66C102 48 92 38 78 32C90 30 84 14 68 7Z" fill="#A5142A"/><rect x="6" y="56" width="94" height="23" rx="11.5" transform="rotate(8 53 67)" fill="#FFF6E4"/><path d="M18 74C44 80 72 84 96 84C100 82 102 78 102 75C74 78 44 74 12 66C12 70 14 73 18 74Z" fill="#E6D3B3"/><circle cx="110" cy="74" r="12" fill="#FFF6E4"/><path d="M100 80C106 84 116 82 121 75C121 84 104 92 100 80Z" fill="#E6D3B3"/></svg>
  );
}

export function TreeIcon({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 88" className={className}><defs><linearGradient id="gm1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#4DBB84"/><stop offset="1" stopColor="#23875A"/></linearGradient><clipPath id="cm1"><rect width="88" height="88" rx="25"/></clipPath></defs><g clipPath="url(#cm1)"><rect width="88" height="88" fill="url(#gm1)"/><g fill="#FFFFFF"><circle cx="14" cy="38" r="2.2"/><circle cx="30" cy="30" r="1.6"/><circle cx="76" cy="34" r="2.4"/><circle cx="80" cy="54" r="1.6"/><circle cx="34" cy="46" r="1.4"/></g>
<path d="M0 0H88V17C80 25 73 22 67 16C60 10 51 12 45 14C36 17 33 27 23 26C13 25 9 19 0 22Z" fill="#FFFFFF"/><path d="M0 22C9 19 13 25 23 26C33 27 36 17 45 14C51 12 60 10 67 16C73 22 80 25 88 17V13C80 20 74 18 68 12C60 6 50 8 44 10C35 13 32 22 23 21C13 20 9 15 0 18Z" fill="#D9EAF2"/>
<rect x="50" y="70" width="8" height="10" fill="#7A3B1E"/><path d="M54 25L66 41H61L71 55H65L77 72H31L43 55H37L47 41H42Z" fill="#0D5638"/><path d="M45 44C51 48 58 47 63 44M40 58C49 63 60 62 68 58" fill="none" stroke="#FFD054" strokeWidth="2.4" strokeLinecap="round"/><g fill="#F2384D"><circle cx="53" cy="39" r="2.6"/><circle cx="60" cy="53" r="2.8"/><circle cx="48" cy="54" r="2.8"/><circle cx="57" cy="67" r="3"/><circle cx="69" cy="67" r="2.6"/></g><path d="M54 16L56.6 21.8 63 22.4 58.2 26.6 59.6 32.8 54 29.5 48.4 32.8 49.8 26.6 45 22.4 51.4 21.8Z" fill="#FFD054"/>
<path d="M0 78C20 70 40 76 56 76C70 76 78 71 88 74V88H0Z" fill="#FFFFFF"/>
<circle cx="22" cy="74" r="14" fill="#FFFFFF"/><path d="M12 84A14 14 0 0 0 36 74C33 82 24 87 12 84Z" fill="#D9EAF2"/><circle cx="22" cy="53" r="11" fill="#FFFFFF"/><path d="M12 61C18 66 27 66 32 61L33 65C27 70 17 70 11 65Z" fill="#F2384D"/><path d="M27 65L33 74L28 76L24 67Z" fill="#C41C31"/><circle cx="19" cy="50" r="1.7" fill="#10262B"/><circle cx="27" cy="50" r="1.7" fill="#10262B"/><path d="M22 53L34 55.5L22 57Z" fill="#FF8A2B"/></g></svg>
  );
}

export function ReindeerIcon({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 88" className={className}><defs><linearGradient id="gm2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FF5468"/><stop offset="1" stopColor="#D01F36"/></linearGradient><clipPath id="cm2"><rect width="88" height="88" rx="25"/></clipPath></defs><g clipPath="url(#cm2)"><rect width="88" height="88" fill="url(#gm2)"/><g fill="#FFFFFF"><circle cx="12" cy="24" r="2.2"/><circle cx="76" cy="46" r="2"/><circle cx="11" cy="50" r="1.6"/><circle cx="78" cy="18" r="1.6"/><circle cx="44" cy="10" r="1.8"/></g>
<g fill="none" stroke="#7A2A14" strokeWidth="5" strokeLinecap="round" strokeLinejoin="round"><path d="M31 34C30 27 25 22 22 12M26 23L14 21M23.500 17L30 11"/><path d="M57 34C58 27 63 22 66 12M62 23L74 21M64.500 17L58 11"/></g>
<rect x="21" y="40" width="46" height="36" rx="5" fill="#FFF6E4"/><path d="M21 46H67V49H21Z" fill="#E6D3B3"/><rect x="39" y="40" width="10" height="36" fill="#FFC53D"/><rect x="17" y="32" width="54" height="14" rx="5" fill="#FFFFFF"/><rect x="39" y="32" width="10" height="14" fill="#FFC53D"/>
<path d="M44 32C35 33 31 27 34 23C38 19 43 25 44 32C45 25 50 19 54 23C57 27 53 33 44 32Z" fill="#FFC53D"/><circle cx="44" cy="31" r="3.500" fill="#E59A2C"/>
<circle cx="31" cy="56" r="3" fill="#10262B"/><circle cx="57" cy="56" r="3" fill="#10262B"/><circle cx="32" cy="55" r="1" fill="#FFFFFF"/><circle cx="58" cy="55" r="1" fill="#FFFFFF"/><circle cx="27" cy="63" r="3" fill="#FFB3AE"/><circle cx="61" cy="63" r="3" fill="#FFB3AE"/><circle cx="44" cy="61" r="6" fill="#E2263C"/><circle cx="42" cy="59" r="1.700" fill="#FFFFFF"/>
<path d="M0 78C16 70 30 77 46 76C62 75 74 69 88 75V88H0Z" fill="#FFFFFF"/><path d="M0 84C20 78 34 84 50 83C66 82 76 77 88 82V88H0Z" fill="#D9EAF2"/></g></svg>
  );
}

export function MysteryIcon({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 88 88" className={className}><defs><linearGradient id="gm3" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFD868"/><stop offset="1" stopColor="#F5A81C"/></linearGradient><clipPath id="cm3"><rect width="88" height="88" rx="25"/></clipPath></defs><g clipPath="url(#cm3)"><rect width="88" height="88" fill="url(#gm3)"/><g fill="#FFFFFF"><circle cx="13" cy="20" r="2.4"/><circle cx="12" cy="46" r="1.8"/><circle cx="78" cy="44" r="2.2"/><circle cx="24" cy="11" r="1.6"/><circle cx="77" cy="14" r="1.8"/><path d="M76 58L77.500 62.500 82 64 77.500 65.500 76 70 74.500 65.500 70 64 74.500 62.500Z"/></g>
<path d="M44 28L69 40V67L44 80 19 67V40Z" fill="#0F2E35"/><path d="M44 52L69 40V67L44 80Z" fill="#1C4E52"/><path d="M19 40L44 52 69 40 44 28Z" fill="#2F7F73"/>
<text x="44" y="74" textAnchor="middle" fontFamily="Mountains of Christmas, cursive" fontWeight="700" fontSize="27" fill="#FFD054">?</text>
<g transform="translate(20 1) scale(0.44)"><path d="M14 62C18 28 42 5 68 7C98 9 116 36 116 66L103 66C102 54 98 47 92 44L94 76Z" fill="#E2263C"/><path d="M68 7C98 9 116 36 116 66L103 66C102 48 92 38 78 32C90 30 84 14 68 7Z" fill="#A5142A"/><rect x="4" y="55" width="98" height="26" rx="13" transform="rotate(8 53 67)" fill="#FFFFFF"/><path d="M18 76C44 82 72 86 96 86C100 84 102 80 102 77C74 80 44 76 12 68C12 72 14 75 18 76Z" fill="#DDE6EC"/><circle cx="110" cy="74" r="13" fill="#FFFFFF"/></g>
<path d="M0 80C14 72 28 80 44 79C60 78 74 71 88 77V88H0Z" fill="#FFFFFF"/><path d="M0 85C18 80 34 86 52 85C68 84 78 79 88 83V88H0Z" fill="#D9EAF2"/></g></svg>
  );
}

export function SleepingBox({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 150 150" className={className}><rect x="30" y="66" width="90" height="70" rx="8" fill="#2B6B62"/><rect x="66" y="66" width="18" height="70" fill="#F7BC3B"/><rect x="22" y="48" width="106" height="26" rx="8" fill="#3A8478"/><rect x="66" y="48" width="18" height="26" fill="#F7BC3B"/><path d="M75 48C54 50 42 36 50 26C58 17 72 30 75 48C78 30 92 17 100 26C108 36 96 50 75 48Z" fill="#F7BC3B"/><path d="M50 98Q56 104 62 98M88 98Q94 104 100 98" fill="none" stroke="#FFFFFF" strokeWidth="4" strokeLinecap="round"/><path d="M120 34H134L120 48H134M138 12H148L138 22H148" fill="none" stroke="#760006" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round"/></svg>
  );
}

export function ClosedBox({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 0 330 370" className={className}><defs><pattern id="tbR" width="44" height="44" patternUnits="userSpaceOnUse" x="143"><rect width="44" height="44" fill="#F7BC3B"/><path d="M22 0L44 22L22 44L0 22Z" fill="#F1F5F2"/><path d="M22 7L37 22L22 37L7 22Z" fill="#C2233D"/><path d="M22 14L30 22L22 30L14 22Z" fill="#0F2E35"/></pattern></defs>
<ellipse cx="165" cy="352" rx="150" ry="12" fill="#420206"/>
<rect x="30" y="160" width="270" height="190" rx="8" fill="#1C4E52"/><rect x="30" y="160" width="270" height="22" fill="#0F2E35"/>
<rect x="143" y="160" width="44" height="190" fill="url(#tbR)"/>
<rect x="14" y="108" width="302" height="60" rx="10" fill="#2B6B62"/><rect x="143" y="108" width="44" height="60" fill="url(#tbR)"/>
<path d="M165 106C120 104 58 88 62 48C65 14 112 12 135 42C150 62 160 84 165 106Z" fill="#F7BC3B"/><path d="M165 106C210 104 272 88 268 48C265 14 218 12 195 42C180 62 170 84 165 106Z" fill="#F7BC3B"/>
<path d="M150 96C122 92 88 78 90 54C92 38 112 40 126 56C137 69 145 82 150 96Z" fill="#C98A14"/><path d="M180 96C208 92 242 78 240 54C238 38 218 40 204 56C193 69 185 82 180 96Z" fill="#C98A14"/>
<rect x="147" y="84" width="36" height="30" rx="9" fill="#FFD36B"/></svg>
  );
}

export function OpenBox({ className }: Props) {
  return (
    <svg aria-hidden="true" viewBox="0 60 460 495" className={className}><defs><pattern id="tbM" width="56" height="56" patternUnits="userSpaceOnUse" x="202"><rect width="56" height="56" fill="#F7BC3B"/><path d="M28 0L56 28L28 56L0 28Z" fill="#F1F5F2"/><path d="M28 9L47 28L28 47L9 28Z" fill="#C2233D"/><path d="M28 18L38 28L28 38L18 28Z" fill="#0F2E35"/></pattern></defs>
<ellipse cx="230" cy="536" rx="215" ry="16" fill="#420206"/>
<path d="M40 300L230 60 420 300Z" fill="#F7BC3B"/><path d="M110 300L230 60 350 300Z" fill="#FFE1A1"/>
<rect x="40" y="290" width="380" height="244" rx="10" fill="#1C4E52"/><rect x="40" y="290" width="380" height="26" fill="#0F2E35"/><rect x="202" y="290" width="56" height="244" fill="url(#tbM)"/>
<g transform="translate(34 -62) rotate(13 230 260)"><rect x="20" y="222" width="420" height="78" rx="12" fill="#2B6B62"/><rect x="202" y="222" width="56" height="78" fill="url(#tbM)"/>
<path d="M230 220C172 218 96 196 100 144C104 100 164 98 194 138C212 164 224 192 230 220Z" fill="#F7BC3B"/><path d="M230 220C288 218 364 196 360 144C356 100 296 98 266 138C248 164 236 192 230 220Z" fill="#F7BC3B"/><path d="M212 208C176 202 132 184 134 154C136 132 164 134 182 156C196 172 206 190 212 208Z" fill="#C98A14"/><path d="M248 208C284 202 328 184 326 154C324 132 296 134 278 156C264 172 254 190 248 208Z" fill="#C98A14"/><rect x="207" y="192" width="46" height="38" rx="11" fill="#FFD36B"/></g></svg>
  );
}

export function MysteryGift({ className, body, lid, ribbon }: Props & BoxColors) {
  return (
    <svg aria-hidden="true" viewBox="0 0 330 370" className={className}><defs><pattern id="tbC" width="44" height="44" patternUnits="userSpaceOnUse" x="143"><rect width="44" height="44" fill={ribbon}/><path d="M22 0L44 22L22 44L0 22Z" fill="#F1F5F2"/><path d="M22 7L37 22L22 37L7 22Z" fill={body}/><path d="M22 14L30 22L22 30L14 22Z" fill={ribbon}/></pattern></defs>
<ellipse cx="165" cy="352" rx="150" ry="12" fill="#0B2328"/>
<rect x="30" y="160" width="270" height="190" rx="8" fill={body}/><rect x="143" y="160" width="44" height="190" fill="url(#tbC)"/>
<rect x="14" y="108" width="302" height="60" rx="10" fill={lid}/><rect x="143" y="108" width="44" height="60" fill="url(#tbC)"/>
<path d="M165 106C120 104 58 88 62 48C65 14 112 12 135 42C150 62 160 84 165 106Z" fill={ribbon}/><path d="M165 106C210 104 272 88 268 48C265 14 218 12 195 42C180 62 170 84 165 106Z" fill={ribbon}/>
<path d="M150 96C122 92 88 78 90 54C92 38 112 40 126 56C137 69 145 82 150 96Z" fill="#0F2E35"/><path d="M180 96C208 92 242 78 240 54C238 38 218 40 204 56C193 69 185 82 180 96Z" fill="#0F2E35"/>
<rect x="147" y="84" width="36" height="30" rx="9" fill="#F1F5F2"/></svg>
  );
}
