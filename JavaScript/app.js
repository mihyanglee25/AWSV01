
const bookUrl = "https://wikidocs.net/book/16914";
const chapters = window.CHAPTERS || [];
const nav = document.querySelector("#chapterNav");
const grid = document.querySelector("#chapterGrid");
const detail = document.querySelector("#chapterDetail");
const search = document.querySelector("#searchInput");

const escapeHtml = (value="") =>
  String(value).replace(/[&<>"']/g, m => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#039;'}[m]));

function renderNav(list = chapters){
  nav.innerHTML = list.map(ch => `
    <button type="button" data-no="${escapeHtml(ch.number)}">
      <strong>${escapeHtml(ch.number)}</strong> ${escapeHtml(ch.title)}
    </button>`).join("");
}

function renderGrid(list = chapters, query=""){
  if(!list.length){
    grid.innerHTML = `<div class="empty">검색 결과가 없습니다.</div>`;
    return;
  }
  const q = query.trim().toLowerCase();
  grid.innerHTML = list.map(ch => {
    const title = escapeHtml(ch.title);
    const summary = escapeHtml(ch.summary);
    return `
      <article class="chapter-card" data-no="${escapeHtml(ch.number)}" tabindex="0">
        <span class="chapter-no">CHAPTER ${escapeHtml(ch.number)}</span>
        <h3>${title}</h3>
        <p>${summary}</p>
        <span class="tag">${ch.items.length}개 학습 항목</span>
      </article>`;
  }).join("");
}

function showDetail(no){
  const ch = chapters.find(x => x.number === no);
  if(!ch) return;
  document.querySelectorAll("#chapterNav button").forEach(b => b.classList.toggle("active", b.dataset.no === no));
  detail.innerHTML = `
    <section class="detail">
      <div class="detail-head">
        <div class="kicker">CHAPTER ${escapeHtml(ch.number)}</div>
        <h2>${escapeHtml(ch.title)}</h2>
        <p>${escapeHtml(ch.summary)}</p>
      </div>
      <div class="detail-body">
        <h3>학습 구성</h3>
        <ul class="topic-list">
          ${ch.items.map((item,i)=>`<li><strong>${String(i+1).padStart(2,"0")}.</strong> ${escapeHtml(item)}</li>`).join("")}
        </ul>
        <div class="learning-box">
          <strong>학습 포인트</strong><br>
          개념을 먼저 확인한 뒤 실습 항목을 따라가며 서비스 간 연결 관계를 아키텍처 관점에서 정리하도록 구성했습니다.
        </div>
      </div>
    </section>`;
  detail.scrollIntoView({behavior:"smooth", block:"start"});
}

function filterChapters(q){
  q = q.trim().toLowerCase();
  if(!q) return chapters;
  return chapters.filter(ch =>
    ch.title.toLowerCase().includes(q) ||
    ch.summary.toLowerCase().includes(q) ||
    ch.items.some(x => x.toLowerCase().includes(q))
  );
}

nav.addEventListener("click", e => {
  const b = e.target.closest("button[data-no]");
  if(b) showDetail(b.dataset.no);
});
grid.addEventListener("click", e => {
  const c = e.target.closest("[data-no]");
  if(c) showDetail(c.dataset.no);
});
grid.addEventListener("keydown", e => {
  if((e.key === "Enter" || e.key === " ") && e.target.matches("[data-no]")){
    e.preventDefault(); showDetail(e.target.dataset.no);
  }
});
search.addEventListener("input", e => {
  const list = filterChapters(e.target.value);
  renderGrid(list, e.target.value);
  renderNav(list);
});
document.querySelectorAll("[data-book-link]").forEach(a => a.href = bookUrl);

renderNav();
renderGrid();
showDetail("03");
