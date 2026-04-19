import { renderHome } from "./pages/HomePage.js"
import { renderClass } from "./pages/ClassPage.js"
import { renderRoadmap } from "./pages/RoadmapPage.js"
import { renderMateriPage } from "./pages/MateriPage.js"

export function router() {
  const hash = location.hash

  console.log("CURRENT HASH:", hash)

  // =====================
  // HOME
  // =====================
  if (!hash || hash === "#home") {
    renderHome()
    return
  }

  // =====================
  // CLASS PAGE
  // =====================
  if (hash === "#class7") {
    renderClass(7)
    return
  }

  if (hash === "#class8") {
    renderClass(8)
    return
  }

  if (hash === "#class9") {
    renderClass(9)
    return
  }

  // =====================
  // ROADMAP PAGE
  // =====================
  if (hash === "#roadmap7") {
    renderRoadmap(7)
    return
  }

  if (hash === "#roadmap8") {
    renderRoadmap(8)
    return
  }

  if (hash === "#roadmap9") {
    renderRoadmap(9)
    return
  }

  // =====================
  // 📖 MATERI PAGE (NEW - WAJIB)
  // format: #materi-7-0-2
  // =====================
  if (hash.startsWith("#materi-")) {
    const parts = hash.replace("#materi-", "").split("-")

    const kelas = Number(parts[0])
    const temaIndex = Number(parts[1])
    const subIndex = Number(parts[2])

    if (isNaN(kelas) || isNaN(temaIndex) || isNaN(subIndex)) {
      console.error("❌ Materi route error:", hash)
      return
    }

    renderMateriPage(kelas, temaIndex, subIndex)
    return
  }

  // =====================
  // 🧠 PRETEST / POSTTEST / EXPERIENCE (DUMMY PAGE)
  // =====================
  if (
    hash.startsWith("#pretest-") ||
    hash.startsWith("#posttest-") ||
    hash.startsWith("#experience-")
  ) {
    const parts = hash.split("-")

    const kelas = Number(parts[1])
    const temaIndex = Number(parts[2])
    const subIndex = Number(parts[3])

    const type = hash.split("-")[0].replace("#", "")

    document.querySelector("#app").innerHTML = `
      <div style="padding:40px;font-family:serif;">

        <h2>${type.toUpperCase()}</h2>

        <p>
          Kelas ${kelas} / Tema ${temaIndex} / Sub ${subIndex}
        </p>

        <button onclick="location.hash='#materi-${kelas}-${temaIndex}-${subIndex}'">
          ← Kembali ke Materi
        </button>

      </div>
    `
    return
  }

  // =====================
  // FALLBACK
  // =====================
  renderHome()
}