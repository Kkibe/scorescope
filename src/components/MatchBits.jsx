export function StatusBadge({ status, minute }) {
    if (status === "live") {
        return <span className="badge badge--live">Live{minute ? ` · ${minute}` : ""}</span>;
    }
    if (status === "finished") {
        return <span className="badge badge--finished">FT</span>;
    }
    return <span className="badge badge--scheduled">Scheduled</span>;
}
export function FormPill({ result }) {
    const cls = result === "W" ? "win" : result === "D" ? "draw" : "loss";
    return <span className={`form-pill form-pill--${cls}`}>{result}</span>;
}
export function formatKickoff(iso) {
    const d = new Date(iso);
    const day = d.toLocaleDateString("en-US", {
        weekday: "short",
        month: "short",
        day: "numeric",
    });
    const time = d.toLocaleTimeString("en-US", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
    });
    return { day, time };
}
