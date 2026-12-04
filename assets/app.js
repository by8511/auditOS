import { renderHome, bindHome } from "./home.js";
import { renderDetail } from "./detail.js";
import { renderReviews, bindReviews } from "./reviews.js";
import { renderHistory } from "./history.js";
import { todayArchive } from "./today.js";

const state = { release: null, reviews: null, history: null };
const pageNames = { home: "赛前观点", reviews: "昨日赛事复盘", history: "历史表现" };
const pages = ["home", "reviews", "history"];
const homeMount = document.querySelector("#homeMount");
const reviewsMount = document.querySelector("#reviewsMount");
const historyMount = document.querySelector("#historyMount");
const dialog = document.querySelector("#detailDialog");

function jsonUrl(path) { return new URL(path, document.baseURI); }

async function readJson(path) {
  const response = await fetch(jsonUrl(path), { cache: "no-store" });
  if (!response.ok) throw new Error(`HTTP ${response.status}`);
  return response.json();
}

async function sha256(response) {
  const bytes = await response.arrayBuffer();
  const digest = await crypto.subtle.digest("SHA-256", bytes);
  return [...new Uint8Array(digest)].map((byte) => byte.toString(16).padStart(2, "0")).join("");
}

async function loadApprovedRelease() {
  const pointerUrl = jsonUrl("data/current.json");
  const pointerResponse = await fetch(pointerUrl, { cache: "no-store" });
  if (pointerResponse.status === 404) return null;
  if (!pointerResponse.ok) throw new Error(`current.json HTTP ${pointerResponse.status}`);
  const pointer = await pointerResponse.json();
  if (!pointer.releasePath || !pointer.sha256 || !/^releases\/[a-zA-Z0-9._+-]+\.json$/.test(pointer.releasePath)) return null;
  const releaseResponse = await fetch(new URL(pointer.releasePath, pointerUrl), { cache: "no-store" });
  if (!releaseResponse.ok) throw new Error(`release HTTP ${releaseResponse.status}`);
  const digest = await sha256(releaseResponse.clone());
  if (digest !== pointer.sha256) throw new Error("正式发布数据校验失败");
  const release = await releaseResponse.json();
  if (release.release_id !== pointer.releaseId || !Array.isArray(release.matches)) throw new Error("正式发布数据与索引不匹配");
  return release;
}

function navigate(page) {
  pages.forEach((name) => {
    const section = document.querySelector(`[data-page="${name}"]`);
    section.classList.toggle("active", name === page);
    section.hidden = name !== page;
  });
  document.querySelectorAll("[data-nav]").forEach((button) => button.classList.toggle("active", button.dataset.nav === page));
  document.querySelector("#pageSubtitle").textContent = pageNames[page];
  window.scrollTo({ top: 0, behavior: "smooth" });
}

async function openDetail(match) {
  document.querySelector("#detailTitle").textContent = `${match.home_name} · ${match.away_name}`;
  document.querySelector("#detailMeta").textContent = match.reviewResult
    ? `${match.competition_name} · ${match.official_match_number} · 实际比分 ${match.reviewResult}`
    : `${match.competition_name} · ${match.official_match_number}`;
  document.querySelector("#detailMount").innerHTML = match.reviewMarkup || renderDetail(match);
  dialog.showModal();
}

function errorMarkup(message) {
  return `<div class="section"><div class="empty-state"><strong>数据暂不可用</strong>${message}</div></div>`;
}

async function init() {
  try { state.release = await loadApprovedRelease(); }
  catch (error) { console.error(error); }
  if (!state.release) state.release = todayArchive;
  if (!homeMount.innerHTML) {
    homeMount.innerHTML = renderHome(state.release);
    bindHome(state.release, openDetail);
  }
  try { state.reviews = await readJson("data/reviews-public-v1.json"); } catch { state.reviews = null; }
  reviewsMount.innerHTML = renderReviews(state.reviews);
  bindReviews(openDetail);
  try { state.history = await readJson("data/history-public-v2.json"); } catch (error) { historyMount.innerHTML = errorMarkup(error.message); }
  if (state.history) historyMount.innerHTML = renderHistory(state.history);
}

document.querySelectorAll("[data-nav]").forEach((button) => button.addEventListener("click", () => navigate(button.dataset.nav)));
document.querySelector("#closeDetail").addEventListener("click", () => dialog.close());
dialog.addEventListener("click", (event) => { if (event.target === dialog) dialog.close(); });
document.querySelector("#refreshButton").addEventListener("click", () => window.location.reload());
init();
