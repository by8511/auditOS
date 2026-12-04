import { directionLabel, escapeHtml, formatKickoff, scoreText } from "./util.js";

const disclaimer = [
  "Grogu赛前分析所提供的赛事分析、比分观点、数据解读、焦点推荐等内容，均基于公开信息整理，并结合 AI 辅助生成与人工编辑完成，仅供体育资讯交流与参考使用，不构成任何形式的承诺、保证或购彩建议。",
  "赛事结果受临场状态、伤病、战术、天气等多种不可预测因素影响，用户应理性判断并自行承担相关风险。",
  "本平台仅提供赛事资讯、数据整理与分析服务，不参与任何形式的投注、代投、资金交易或盈利承诺行为。购彩请前往线下合法彩票销售渠道。",
  "平台不保证相关内容的真实性、准确性、完整性、时效性或结果表现。因赛事变化、第三方数据源异常、网络问题、系统维护或其他不可控因素导致的信息偏差、延迟或服务中断，平台不承担由此产生的相关责任。",
  "平台重视用户隐私与信息安全，用户相关信息仅用于基础服务与功能支持。未经用户授权或法律法规另有规定，不会向第三方公开或用于其他商业用途。",
  "平台内所有原创内容及数据整理内容，其知识产权归 Grogu赛前分析所有，未经许可不得转载、搬运、传播或用于商业用途。",
  "继续使用本服务，即视为您已阅读并同意本免责声明全部内容。",
  "本免责声明的最终解释权归 Grogu赛前分析所有。",
];

function probabilityCells(probabilities) {
  const labels = ["主胜", "平局", "客胜"];
  const values = [probabilities.home_bp, probabilities.draw_bp, probabilities.away_bp];
  return values.map((value, index) => `<div class="probability"><strong>${Math.round(value / 100)}%</strong><small>${labels[index]}</small></div>`).join("");
}

function scoreCells(picks) {
  return picks.map((pick) => `<div class="score-pick ${pick.role === "primary" ? "primary" : ""}"><small>${({ primary: "主推", secondary: "次选", aggressive: "进取" })[pick.role] || pick.role}</small><strong>${scoreText(pick)}</strong></div>`).join("");
}

function kickoffStatus(match) {
  const kickoff = new Date(match.kickoff_at);
  if (!Number.isNaN(kickoff.getTime()) && Date.now() >= kickoff.getTime()) {
    return `<span class="match-status started">已开赛</span>`;
  }
  return escapeHtml(formatKickoff(match.kickoff_at));
}

export function matchCard(match, featured = false) {
  const prediction = match.prediction;
  return `<button class="match-card ${featured ? "featured" : ""}" type="button" data-match-id="${escapeHtml(match.match_id)}">
    <div class="match-top"><span class="league">${escapeHtml(match.competition_name)}</span><span>${escapeHtml(match.official_match_number)} · ${kickoffStatus(match)}</span></div>
    <div class="teams"><div class="team"><strong>${escapeHtml(match.home_name)}</strong></div><span class="vs">VS</span><div class="team"><strong>${escapeHtml(match.away_name)}</strong></div></div>
    <div class="prediction-row"><div class="direction-box"><span>模型方向</span><strong>${escapeHtml(directionLabel(prediction.direction))}</strong></div><div class="probabilities">${probabilityCells(prediction.probabilities)}</div></div>
    <div class="score-picks">${scoreCells(prediction.score_picks)}</div>
    <div class="card-bottom"><span>${escapeHtml(prediction.model_version)}</span><span class="${featured ? "featured-mark" : ""}">${featured ? "重点赛事" : "查看详情"}　›</span></div>
  </button>`;
}

function selectOptions(label, values, selected = "") {
  return `<option value="">全部${label}</option>${values.map((value) => `<option value="${escapeHtml(value)}" ${value === selected ? "selected" : ""}>${escapeHtml(value)}</option>`).join("")}`;
}

export function renderHome(release) {
  const matches = release?.matches || [];
  const numbers = matches.map((match) => match.official_match_number);
  const teams = [...new Set(matches.flatMap((match) => [match.home_name, match.away_name]))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  const competitions = [...new Set(matches.map((match) => match.competition_name))].sort((a, b) => a.localeCompare(b, "zh-CN"));
  const featured = matches.filter((match) => match.featured);
  const releaseLabel = release ? (release.display_name || `发布批次 ${release.release_id}`) : "暂无赛前观点";
  return `<div class="hero"><div class="hero-panel"><div class="eyebrow">Grogu原力 · V2.1</div><h1 id="homeTitle">今日竞彩足球赛前观点</h1><p>根据公开数据、专家复核与 AI 辅助情报合并整理，赛前快速看重点。</p><div class="hero-meta"><span>${releaseLabel}</span><span>${matches.length ? `${matches.length} 场赛事` : "等待正式数据"}</span></div></div></div>
    <section class="method"><h2>每日赛程整理</h2><p>围绕每日赛程整理公开数据、专家复核与 AI 辅助情报，帮助用户在赛前快速了解赛事背景和重点信息。</p><div class="method-grid"><article class="method-item"><b>数据整理</b><p>同步每日赛程、球队基础信息与公开数据。</p></article><article class="method-item"><b>赛前观点</b><p>围绕比赛背景整理赛前可读内容。</p></article><article class="method-item"><b>专家复核</b><p>重点场次由人工检查表达与风险提示。</p></article><article class="method-item"><b>AI情报</b><p>辅助汇总公开信息，提升整理效率。</p></article></div></section>
    <section class="quick-filter"><div class="quick-filter-head"><h2>快速筛选</h2><button id="clearFilters" class="clear-button" type="button" aria-label="清除筛选">×</button></div><div class="filter-grid"><div class="filter-field"><label for="matchNumberFilter">场次编号</label><select id="matchNumberFilter" aria-label="场次编号">${selectOptions("场次", numbers)}</select></div><div class="filter-field"><label for="teamFilter">球队</label><select id="teamFilter" aria-label="球队">${selectOptions("球队", teams)}</select></div><div class="filter-field"><label for="competitionFilter">联赛</label><select id="competitionFilter" aria-label="联赛">${selectOptions("联赛", competitions)}</select></div></div></section>
    <section class="section"><div class="section-heading"><h2>重点赛事</h2><p>${featured.length ? `${featured.length} 场` : "暂无"}</p></div><div id="featuredList" class="match-list">${featured.length ? featured.map((match) => matchCard(match, true)).join("") : `<div class="empty-state" data-empty-state><strong>暂无已批准的重点赛事</strong>完成数据采集、人工复核和锁定后，这里才会展示正式赛前观点。</div>`}</div></section>
    <section class="section"><div class="section-heading"><h2>全部赛事</h2><p>${matches.length ? `${matches.length} 场` : "暂无"}</p></div><div id="allList" class="match-list">${matches.length ? matches.map((match) => matchCard(match)).join("") : `<div class="empty-state" data-empty-state><strong>今日暂无可展示赛事</strong>当前没有已批准的正式 release，页面不会展示未锁定或演示数据。</div>`}</div></section>
    <section class="disclaimer"><h2>免责声明</h2>${disclaimer.map((paragraph) => `<p>${paragraph}</p>`).join("")}</section>`;
}

export function bindHome(release, openDetail) {
  const matches = release?.matches || [];
  const bindCards = () => {
    document.querySelectorAll("[data-match-id]").forEach((button) => button.addEventListener("click", () => openDetail(matches.find((match) => match.match_id === button.dataset.matchId))));
  };
  const apply = () => {
    const number = document.querySelector("#matchNumberFilter").value;
    const team = document.querySelector("#teamFilter").value;
    const competition = document.querySelector("#competitionFilter").value;
    const visible = matches.filter((match) => (!number || match.official_match_number === number) && (!team || match.home_name === team || match.away_name === team) && (!competition || match.competition_name === competition));
    document.querySelector("#featuredList").innerHTML = visible.filter((match) => match.featured).map((match) => matchCard(match, true)).join("") || `<div class="empty-state" data-empty-state><strong>暂无符合条件的重点赛事</strong>请调整筛选条件。</div>`;
    document.querySelector("#allList").innerHTML = visible.map((match) => matchCard(match)).join("") || `<div class="empty-state" data-empty-state><strong>暂无符合条件的赛事</strong>请调整筛选条件。</div>`;
    bindCards();
  };
  ["#matchNumberFilter", "#teamFilter", "#competitionFilter"].forEach((selector) => document.querySelector(selector)?.addEventListener("change", apply));
  document.querySelector("#clearFilters")?.addEventListener("click", () => { ["#matchNumberFilter", "#teamFilter", "#competitionFilter"].forEach((selector) => { document.querySelector(selector).value = ""; }); apply(); });
  bindCards();
}
