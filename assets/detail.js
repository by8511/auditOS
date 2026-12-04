import { directionLabel, escapeHtml, scoreText, sourceMarkup } from "./util.js";

const titleOrder = ["赛前观点", "双方球队基本信息", "双方实力与状态分化", "模型输入摘要", "判断重点"];

function sectionByTitle(sections, title) {
  return sections.find((section) => section.title === title || section.key === ({
    "赛前观点": "pre_match_view",
    "双方球队基本信息": "team_basics",
    "双方实力与状态分化": "strength_and_form",
    "模型输入摘要": "model_inputs",
    "判断重点": "judgement_focus",
  })[title]);
}

function predictionBlock(match, body = "") {
  const prediction = match.prediction;
  return `<section class="detail-block"><h3>赛前观点</h3>${body ? `<p>${escapeHtml(body)}</p>` : ""}<p><strong>${escapeHtml(directionLabel(prediction.direction))}</strong>，主胜 / 平局 / 客胜概率为 ${Math.round(prediction.probabilities.home_bp / 100)}% / ${Math.round(prediction.probabilities.draw_bp / 100)}% / ${Math.round(prediction.probabilities.away_bp / 100)}%。</p><div class="score-pick-detail">${prediction.score_picks.map((pick) => `<div><small>${({ primary: "主推", secondary: "次选", aggressive: "进取" })[pick.role]}</small><strong>${scoreText(pick)}</strong></div>`).join("")}</div></section>`;
}

export function renderDetail(match) {
  const sections = match.analysis_sections || [];
  const explicitView = sectionByTitle(sections, "赛前观点");
  const blocks = titleOrder.flatMap((title) => {
    if (title === "赛前观点") return [predictionBlock(match, explicitView?.body || "")];
    const section = sectionByTitle(sections, title);
    return section?.body ? [`<section class="detail-block"><h3>${title}</h3><p>${escapeHtml(section.body)}</p></section>`] : [];
  });
  const sources = match.sources || [];
  blocks.push(`<section class="detail-block"><h3>本场数据来源</h3>${sources.length ? `<div class="source-list">${sourceMarkup(sources)}</div>` : `<p>未提供可核验来源，本场不展示扩展事实。</p>`}</section>`);
  return blocks.join("");
}
