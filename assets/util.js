export function escapeHtml(value) {
  return String(value ?? "").replace(/[&<>"']/g, (character) => ({
    "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;",
  })[character]);
}

export function percentMetric(metric) {
  return metric && metric.rate !== null && metric.rate !== undefined ? `${metric.rate}%` : "暂无";
}

export function metricText(metric) {
  return `${metric?.hits ?? 0}/${metric?.sample ?? 0}`;
}

export function directionLabel(value) {
  return { home: "主胜", draw: "平局", away: "客胜", home_or_draw: "主队不败", away_or_draw: "客队不败" }[value] || value;
}

export function scoreText(pick) {
  return `${pick.home_goals}-${pick.away_goals}`;
}

export function formatKickoff(value) {
  if (!value) return "时间未提供";
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return new Intl.DateTimeFormat("zh-CN", { timeZone: "Asia/Shanghai", month: "numeric", day: "numeric", hour: "2-digit", minute: "2-digit", hour12: false }).format(date);
}

export function sourceMarkup(sources = []) {
  return sources.map((source) => {
    const url = typeof source.url === "string" && /^https?:\/\//i.test(source.url) ? source.url : "#";
    return `<article><a href="${escapeHtml(url)}" target="_blank" rel="noopener noreferrer">${escapeHtml(source.name || source.source_code)}</a><small>${escapeHtml((source.used_fields || []).join("、"))}</small></article>`;
  }).join("");
}
