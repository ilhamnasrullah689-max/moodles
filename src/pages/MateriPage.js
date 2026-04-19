import { DetailMateriData } from "../data/DetailMateriData.js"
import { linkMateri } from "../data/linkMateri.js"

export function renderMateriPage(kelas, temaIndex, subIndex) {
  const tema = DetailMateriData[kelas]?.[temaIndex]
  const subtema = tema?.subtema?.[subIndex]

  if (!tema || !subtema) {
    document.querySelector("#app").innerHTML = `
      <div style="padding:40px;font-family:serif;">
        <h2>Materi tidak ditemukan</h2>
        <button onclick="location.hash='#class${kelas}'">Kembali</button>
      </div>
    `
    return
  }

  const links =
    linkMateri?.[kelas]?.[temaIndex]?.[subIndex] || {}

  const safeLink = (url) => (url && url !== "" ? url : "#")

  document.querySelector("#app").innerHTML = `
    <div class="materi-wrapper">

      <div class="materi-page">

        <header class="materi-header">

          <h1>${tema.tema}</h1>

          <button class="home-btn" onclick="location.hash='#home'">HOME</button>

        </header>

        <article class="materi-content">

          <h2>${subtema.judul}</h2>

          <p>${subtema.narasi}</p>

        </article>

        <div class="materi-actions">

          <a href="${safeLink(links.materi)}" target="_blank">Materi</a>

          <a href="${safeLink(links.pretest)}" target="_blank">Pretest</a>

          <a href="${safeLink(links.posttest)}" target="_blank">Posttest</a>

          <a href="${safeLink(links.pengalaman)}" target="_blank">Refleksi</a>

        </div>

      </div>

    </div>
  `
}