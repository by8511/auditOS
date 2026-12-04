import { escapeHtml, sourceMarkup } from "./util.js";

let reviewIndex = new Map();

function metric(matches, key) {
  const sample = matches.length;
  const hits = matches.filter((match) => match.hits[key]).length;
  return { hits, sample, rate: sample ? (hits / sample * 100).toFixed(1) : "0.0" };
}

function hitCell(label, hit, positive = "命中", negative = "未中") {
  return `<div class="hit-cell ${hit ? "yes" : "no"}"><strong>${label}</strong><small>${hit ? positive : negative}</small></div>`;
}

function reviewDetail(match) {
  const events = match.keyEvents || [];
  const scores = match.scores || [];
  const hitDirection = match.hits.direction ? "赛前方向与90分钟赛果一致。" : "赛前方向与90分钟赛果不一致；当前记录不补猜导致偏差的临场事件。";
  const hitCoverage = match.hits.scoreCoverage ? `实际比分在 ${scores.join(" / ")} 中。` : `实际比分不在 ${scores.join(" / ")} 中。`;
  const hitPrimary = match.hits.primaryScore ? `主推 ${scores[0]} 精确命中。` : `主推 ${scores[0]} 未精确命中。`;
  const sources = match.sources || [];
  const sourcesMarkup = sources.length ? `<div class="source-list">${sourceMarkup(sources)}</div>` : `<p>这条历史记录没有保留可访问的赛果来源链接。</p>`;
  return `<section class="detail-block"><h3>赛前锁定预测</h3><p>${escapeHtml(match.direction)} · 主胜 / 平局 / 客胜 ${match.probabilities.map((value) => `${value}%`).join(" / ")}</p><div class="score-pick-detail">${scores.map((score, index) => `<div><small>${["主推", "次选", "进取"][index]}</small><strong>${escapeHtml(score)}</strong></div>`).join("")}</div></section>
    <section class="detail-block"><h3>固定复盘结果</h3><div class="hit-grid">${hitCell("方向", match.hits.direction)}${hitCell("三比分", match.hits.scoreCoverage, "覆盖", "未覆盖")}${hitCell("主推", match.hits.primaryScore)}</div></section>
    <section class="detail-block"><h3>关键事件</h3>${events.length ? `<ul class="detail-list">${events.map((event) => `<li>${escapeHtml(event)}</li>`).join("")}</ul>` : `<p>历史记录未保存可核验的逐分钟事件，因此不补写。</p>`}</section>
    <section class="detail-block"><h3>赛后分析</h3><ul class="detail-list"><li><strong>方向规则：</strong>${hitDirection}</li><li><strong>三比分规则：</strong>${hitCoverage}</li><li><strong>主推排序：</strong>${hitPrimary}</li><li><strong>后续注意：</strong>将本场保留为长期概率校准与比分偏差样本，不因单场结果改写核心规则。</li></ul></section>
    <section class="detail-block"><h3>本场数据来源</h3><div class="source-list">${sourcesMarkup}</div></section>`;
}

function card(match) {
  const count = Object.values(match.hits).filter(Boolean).length;
  const state = count === 3 ? "hit-all" : count ? "hit-partial" : "miss";
  return `<article class="review-card ${state}"><div class="review-card-top"><strong>${escapeHtml(match.home)} · ${escapeHtml(match.away)}</strong><span>${escapeHtml(match.number)} · ${escapeHtml(match.competition)}</span></div><div class="review-result"><span>实际比分</span><strong>${escapeHtml(match.result90)}</strong></div><div class="hit-grid">${hitCell("方向", match.hits.direction)}${hitCell("三比分", match.hits.scoreCoverage, "覆盖", "未覆盖")}${hitCell("主推", match.hits.primaryScore)}</div><button class="review-open" type="button" data-review-id="${escapeHtml(match.matchId)}">查看复盘详情</button></article>`;
}

export function renderReviews(data) {
  const batches = data?.batches || [];
  if (!batches.length) return `<div class="page-heading"><h1 id="reviewsTitle">昨日赛事复盘</h1></div><div class="section"><div class="empty-state"><strong>暂无可审计复盘</strong>赛果确认并写入历史账本后才会展示。</div></div>`;
  const batch = batches.at(-1);
  reviewIndex = new Map(batch.matches.map((match) => [match.matchId, match]));
  const direction = metric(batch.matches, "direction");
  const coverage = metric(batch.matches, "scoreCoverage");
  const primary = metric(batch.matches, "primaryScore");
  const [, , month, day] = batch.date.match(/^(\d{4})-(\d{2})-(\d{2})$/);
  const date = `${Number(month)}月${Number(day)}日`;
  return `<div class="page-heading"><h1 id="reviewsTitle">昨日赛事复盘</h1><p>按赛前锁定记录与90分钟赛果逐场核对。</p></div><section class="summary-panel"><h2>${date}</h2><div class="summary-stats"><div class="summary-stat"><strong>${direction.hits}/${direction.sample} · ${direction.rate}%</strong><small>方向命中</small></div><div class="summary-stat"><strong>${coverage.hits}/${coverage.sample} · ${coverage.rate}%</strong><small>三比分覆盖</small></div><div class="summary-stat"><strong>${primary.hits}/${primary.sample} · ${primary.rate}%</strong><small>主推命中</small></div></div></section><div class="section-heading" style="margin-left:16px;margin-right:16px"><h2>逐场复盘</h2><p>${batch.matches.length} 场</p></div><div class="review-list">${batch.matches.map(card).join("")}</div>`;
}

export function bindReviews(openDetail) {
  document.querySelectorAll("[data-review-id]").forEach((button) => button.addEventListener("click", () => {
    const review = reviewIndex.get(button.dataset.reviewId);
    openDetail({ home_name: review.home, away_name: review.away, competition_name: review.competition, official_match_number: review.number, reviewResult: review.result90, reviewMarkup: reviewDetail(review) });
  }));
}

export { reviewDetail };
