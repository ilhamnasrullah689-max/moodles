import { DetailMateriData } from "../data/DetailMateriData.js"


export function renderClass(kelas) {
  const data = DetailMateriData[kelas] || []

  document.querySelector("#app").innerHTML = `
    <div class="class-page">

      <header class="class-header">
        <button class="home-btn" onclick="location.hash='#home'">
  HOME
</button>
        <h1>Kelas ${kelas}</h1>
      </header>

      <div class="class-container">

        ${data.map((tema, temaIndex) => `
          
          <section class="tema-card">

            <h2 class="tema-title">${tema.tema}</h2>
            <p class="tema-desc">${tema.ringkasan || ""}</p>

            <div class="subtema-list">

              ${(tema.subtema || []).map((sub, subIndex) => `
                
                <div class="subtema-item"
                  data-link="#materi-${kelas}-${temaIndex}-${subIndex}">
                  
                  <span class="alpha">
                    ${String.fromCharCode(65 + subIndex)}.
                  </span>

                  <span class="text">
                    ${sub.judul}
                  </span>

                </div>

              `).join("")}

            </div>

          </section>

        `).join("")}

      </div>

    </div>
  `

  // =========================
  // 🔥 CLICK HANDLER (WAJIB INI!)
  // =========================
  document.querySelectorAll(".subtema-item").forEach(el => {
    el.addEventListener("click", () => {
      const link = el.getAttribute("data-link")
      location.hash = link
    })
  })
}