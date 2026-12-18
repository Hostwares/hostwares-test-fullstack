const set = (id, t) => { document.getElementById(id).textContent = t; };
fetch("/api/health").then((r) => r.json()).then((d) => set("health", `API: ${d.ok ? "ok" : "down"} (${d.db})`)).catch(() => set("health", "API: unreachable"));
fetch("/api/visits", { method: "POST" }).then((r) => r.json()).then((d) => set("visits", `Visits: ${d.count}`)).catch(() => set("visits", "Visits: error"));
