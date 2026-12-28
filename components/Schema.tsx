/** Schéma de l'architecture du logiciel Thierno Samba (SVG, s'adapte à la largeur). */
export default function Schema({ s }: { s: Record<string, string> }) {
  const boite = (x: number, y: number, w: number, h: number, titre: string, detail?: string, fort = false) => (
    <g>
      <rect x={x} y={y} width={w} height={h} rx={10} fill={fort ? "#1a6b4a" : "#ffffff"} stroke={fort ? "#1a6b4a" : "#d6d5cf"} />
      <text x={x + w / 2} y={y + (detail ? h / 2 - 3 : h / 2 + 5)} textAnchor="middle" fontSize={14} fontWeight={600} fill={fort ? "#ffffff" : "#1a1a18"}>{titre}</text>
      {detail && <text x={x + w / 2} y={y + h / 2 + 16} textAnchor="middle" fontSize={12} fill={fort ? "#d6ede3" : "#6b6b65"}>{detail}</text>}
    </g>
  );
  const fleche = (x1: number, y1: number, x2: number, y2: number) => (
    <line x1={x1} y1={y1} x2={x2} y2={y2} stroke="#2d9e70" strokeWidth={2} markerEnd="url(#pointe)" />
  );
  return (
    <svg viewBox="0 0 760 470" role="img" aria-label={`${s.appareils} → ${s.caddy} → ${s.serveur} → ${s.base}`} className="w-full h-auto">
      <defs>
        <marker id="pointe" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
          <path d="M0,0 L10,5 L0,10 z" fill="#2d9e70" />
        </marker>
      </defs>
      <rect x={20} y={140} width={720} height={250} rx={14} fill="#f0efe9" stroke="#d6d5cf" strokeDasharray="5 5" />
      <text x={36} y={164} fontSize={12} fill="#6b6b65" fontFamily="monospace">{s.nuage}</text>
      <text x={20} y={26} fontSize={12} fill="#1a6b4a" fontFamily="monospace" letterSpacing={2}>{s.appareils.toUpperCase()}</text>
      {boite(20, 40, 220, 58, s.web, s.webDetail)}
      {boite(270, 40, 220, 58, s.membre, s.membreDetail)}
      {boite(520, 40, 220, 58, s.windows, s.windowsDetail)}
      {fleche(130, 98, 300, 170)}
      {fleche(380, 98, 380, 170)}
      {fleche(630, 98, 460, 170)}
      {boite(280, 172, 200, 40, s.caddy)}
      {fleche(380, 212, 380, 236)}
      {boite(204, 238, 352, 64, s.serveur, s.serveurDetail, true)}
      {fleche(380, 302, 380, 326)}
      {boite(310, 328, 140, 44, s.base)}
      {boite(32, 238, 156, 64, s.essai, s.essaiDetail)}
      {boite(572, 238, 156, 64, s.copie, s.copieDetail)}
      {fleche(560, 270, 572, 270)}
      {boite(140, 410, 480, 44, s.ci)}
    </svg>
  );
}
