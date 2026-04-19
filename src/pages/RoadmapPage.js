import { roadmapData } from "../data/roadmapData.js"

export function renderRoadmap(kelas) {
  const data = roadmapData[kelas] || []

  document.querySelector("#app").innerHTML = `
  <div class="roadmap">

    <!-- NAV DOTS -->
    <div class="nav-dots">
      <div class="nav-dot ${kelas == 7 ? "active" : ""}" onclick="location.hash='#roadmap7'"></div>
      <div class="nav-dot ${kelas == 8 ? "active" : ""}" onclick="location.hash='#roadmap8'"></div>
      <div class="nav-dot ${kelas == 9 ? "active" : ""}" onclick="location.hash='#roadmap9'"></div>
    </div>

    <h1 class="roadmap-title">Roadmap Kelas ${kelas}</h1>

    <!-- TIMELINE -->
    <div class="timeline-wrapper">

      <!-- GARIS UTAMA (CENTER DOT) -->
      <div class="timeline-line"></div>

      <div class="timeline-horizontal">
        ${data.map((node, i) => `
          <div class="node-wrapper">

            <div class="node" onclick="openNode('${kelas}', '${node.id}')">
              <div class="dot">${i + 1}</div>
            </div>

            <div class="label">${node.title}</div>

          </div>
        `).join("")}
      </div>

    </div>

    <!-- DETAIL -->
    <div id="detailBox" class="detail-box"></div>

  </div>
  `

  window.openNode = function (kelas, id) {
    const node = roadmapData[kelas].find(n => n.id === id)

    document.getElementById("detailBox").innerHTML = `
      <div class="detail-card">

        <h2>${node.title}</h2>

        <div class="grid-topik">
          ${node.topik.map((t, i) => {
            const huruf = String.fromCharCode(65 + i)
            return `<div class="topik-item">
                      <span class="huruf">${huruf}.</span> ${t}
                    </div>`
          }).join("")}
        </div>

      </div>
    `
  }
}