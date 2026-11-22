const palette = [
    "#0ea5e9", "#22c55e", "#f59e0b", "#ef4444", "#8b5cf6",
    "#ec4899", "#14b8a6", "#f97316", "#3b82f6", "#84cc16",
];
function hash(str) {
    let h = 0;
    for (let i = 0; i < str.length; i++)
        h = (h * 31 + str.charCodeAt(i)) >>> 0;
    return h;
}
function initials(name) {
    const words = name.replace(/^(FC|AFC|Real|AC|SC)\s+/i, "").split(/\s+/);
    if (words.length === 1)
        return words[0].slice(0, 2).toUpperCase();
    return (words[0][0] + words[1][0]).toUpperCase();
}
export function TeamCrest({ team, size = 32, }) {
    const bg = palette[hash(team.id) % palette.length];
    return (<span className="crest" style={{
            width: size,
            height: size,
            background: `linear-gradient(135deg, ${bg}, ${bg}cc)`,
            fontSize: size * 0.36,
        }} aria-label={team.name} title={team.name}>
      {initials(team.name)}
    </span>);
}
