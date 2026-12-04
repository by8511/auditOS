import { escapeHtml, metricText, percentMetric } from "./util.js";

function table(headings, rows) {
  return `<div class="table-scroll"><table><thead><tr>${headings.map((heading) => `<th>${escapeHtml(heading)}</th>`).join("")}</tr></thead><tbody>${rows.map((row) => `<tr>${row.map((cell) => `<td>${escapeHtml(cell)}</td>`).join("")}</tr>`).join("")}</tbody></table></div>`;
}

function kpi(title, metric, denominatorLabel = "有效样本") {
  return `<article class="kpi"><strong>${metricText(metric)} · ${percentMetric(metric)}</strong><b>${title}</b><small>${denominatorLabel} ${metric?.sample ?? 0} 场</small></article>`;
}

function trendChart(data) {
  const points = data.dailyTrends || [];
  if (!points.length) return `<div class="notice">暂无逐日历史样本，趋势图暂不可用。</div>`;
  const width = 640, height = 250, left = 42, right = 14, top = 16, bottom = 42;
  const plotWidth = width - left - right, plotHeight = height - top - bottom;
  const x = (index) => left + index * plotWidth / Math.max(1, points.length - 1);
  const y = (rate) => top + (100 - rate) / 100 * plotHeight;
  const series = [
    { key: "exactDirection", label: "精确胜平负", color: "#c73737" },
    { key: "strategyDirection", label: "不败策略", color: "#7657a6" },
    { key: "scoreCoverage", label: "三比分覆盖", color: "#185d43" },
    { key: "primaryScore", label: "主推比分", color: "#2471aa" },
  ];
  const grid = [0, 25, 50, 75, 100].map((rate) => `<line class="trend-grid" x1="${left}" y1="${y(rate)}" x2="${width - right}" y2="${y(rate)}"></line><text class="trend-label" x="3" y="${y(rate) + 4}">${rate}%</text>`).join("");
  const paths = series.map((item) => {
    const values = points.flatMap((point, index) => {
      const metric = point[item.key];
      if (!metric?.sample || metric.rate === null) return [];
      return [{ x: x(index), y: y(Number(metric.rate)) }];
    });
    return `<polyline class="trend-path" stroke="${item.color}" points="${values.map((value) => `${value.x},${value.y}`).join(" ")}"></polyline>${values.map((value) => `<circle class="trend-point" cx="${value.x}" cy="${value.y}" r="4" fill="${item.color}"></circle>`).join("")}`;
  }).join("");
  const labels = points.map((point, index) => `<text class="trend-label" x="${x(index)}" y="${height - 14}" text-anchor="middle">${point.date.slice(5)}</text>`).join("");
  const legend = series.map((item) => `<span style="color:${item.color}"><i></i>${item.label}</span>`).join("");
  return `<div class="panel"><div class="legend">${legend}<span class="disabled"><i></i>最近30/100场：有效样本不足</span></div><div class="trend-scroll"><svg class="trend-chart" viewBox="0 0 ${width} ${height}" role="img" aria-label="历史成绩趋势">${grid}${paths}${labels}</svg></div><div class="notice">最近30场和最近100场方向滚动率仅在对应有效样本达到要求后显示。</div></div>`;
}

function barList(items) {
  const max = Math.max(1, ...items.map((item) => item.sample));
  return `<div class="bar-list">${items.map((item) => `<div class="bar-row"><span>${escapeHtml(item.score)}</span><div class="bar-track"><i style="width:${item.sample / max * 100}%"></i></div><b>${item.sample} 场</b></div>`).join("")}</div>`;
}

export function renderHistory(data) {
  const core = data.coreMetrics;
  const directionRows = [
    ["精确胜平负", `${data.directionBreakdown.exactOutcome.sample} 场`, `${data.directionBreakdown.exactOutcome.hits} 场`, percentMetric(core.exactDirection)],
    ["不败方向策略", `${data.directionBreakdown.legacyStrategy.sample} 场`, `${data.directionBreakdown.legacyStrategy.hits} 场`, percentMetric(core.strategyDirection)],
  ];
  const probabilityRows = data.probabilityBuckets.map((item) => [item.range, `${item.sample} 场`, `${item.hits} 场`, item.actualRate === null ? "暂无" : `${item.actualRate}%`, item.rankingEligible ? "可比较" : "小样本"]);
  const competitionTypes = { domestic_league: "联赛", domestic_cup: "国内杯赛", continental_club: "洲际俱乐部赛", national_team_tournament: "国家队赛事", national_team_qualifier: "国家队预选赛", national_team_friendly: "国家队友谊赛" };
  const competitionRows = data.competitionBreakdown.map((item) => [competitionTypes[item.competitionType] || "赛事类型未确认", item.competition, `${item.sample} 场`, `${item.exactDirection.hits}/${item.exactDirection.sample} · ${percentMetric(item.exactDirection)}`, `${item.strategyDirection.hits}/${item.strategyDirection.sample} · ${percentMetric(item.strategyDirection)}`, percentMetric(item.primaryScore), item.rankingEligible ? "可比较" : "小样本"]);
  const scoreRows = [
    ["主推比分", metricText(core.primaryScore), percentMetric(core.primaryScore)],
    ["次选比分", metricText(core.secondaryScore), percentMetric(core.secondaryScore)],
    ["进取比分", metricText(core.aggressiveScore), percentMetric(core.aggressiveScore)],
    ["三比分整体覆盖", metricText(core.scoreCoverage), percentMetric(core.scoreCoverage)],
  ];
  const modelRows = Object.entries(data.probabilityQuality).map(([model, quality]) => [model, `${quality.sample} 场`, quality.brierScore, quality.logLoss, quality.marketComparison ? "可对照" : "暂无同批次市场数据"]);
  const rolling = data.rolling;
  const rollingMarkup = `<div class="metric-grid"><div class="metric"><strong>${rolling.last30 ? percentMetric(rolling.last30) : "样本不足"}</strong><small>最近30场方向 · ${rolling.last30?.sample || 0} 场</small></div><div class="metric"><strong>${rolling.last100 ? percentMetric(rolling.last100) : "样本不足"}</strong><small>最近100场方向 · ${rolling.last100?.sample || 0} 场</small></div></div>`;
  return `<div class="page-heading"><h1 id="historyTitle">历史表现</h1><p>只统计逐场记录完整且赛果可核验的样本。</p></div><div class="history-mount">
    <section class="history-section"><h2>核心成绩</h2><div class="kpi-grid"><article class="kpi"><strong>${data.verifiedMatches} 场</strong><b>逐场可核验预测</b><small>方向、比分和赛果均有对应记录</small></article>${kpi("精确胜平负", core.exactDirection)}${kpi("不败方向策略", core.strategyDirection)}${kpi("三比分覆盖", core.scoreCoverage)}${kpi("主推比分命中", core.primaryScore)}</div><div class="notice" style="margin-top:8px">精确胜平负与主队/客队不败策略分开统计，避免口径混合。历史汇总档案不计入逐场成绩。</div></section>
    <section class="history-section"><h2>历史成绩趋势</h2>${trendChart(data)}<h3>方向类型</h3><div class="panel">${table(["预测类型", "场次", "命中", "命中率"], directionRows)}</div>${rollingMarkup}</section>
    <section class="history-section"><h2>模型表现分析</h2><h3>概率区间</h3><div class="panel">${table(["最高预测概率", "场次", "方向命中", "实际命中率", "样本提示"], probabilityRows)}</div><h3>概率评分</h3><div class="panel">${table(["模型版本", "有效场次", "Brier Score", "Log Loss", "市场对照"], modelRows)}</div><h3>按赛事</h3><div class="panel">${table(["赛事类型", "赛事", "场次", "精确胜平负", "不败策略", "主推命中率", "样本"], competitionRows)}</div></section>
    <section class="history-section"><h2>比分分析</h2><h3>比分命中位置</h3><div class="panel">${table(["类型", "命中/样本", "命中率"], scoreRows)}</div><h3>实际比分分布</h3><div class="panel">${barList(data.actualScoreDistribution)}</div><h3>主推比分偏差</h3><div class="metric-grid"><div class="metric"><strong>${data.primaryScoreError.homeGoalsMae ?? "暂无"}</strong><small>主队进球 MAE · ${data.primaryScoreError.sample} 场</small></div><div class="metric"><strong>${data.primaryScoreError.awayGoalsMae ?? "暂无"}</strong><small>客队进球 MAE · ${data.primaryScoreError.sample} 场</small></div></div></section>
  </div>`;
}
