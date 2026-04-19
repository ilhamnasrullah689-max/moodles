export function renderHome() {
  document.querySelector("#app").innerHTML = `
  <div class="home">

    <header class="nav">
      <div class="left">
        <a href="#">About</a>
        <a href="#">Learning</a>
      </div>

      <div class="right">
        <a href="#">Help</a>
        <button class="avatar">M</button>
      </div>
    </header>

    <main class="hero">

      <h1 class="title">Moodles</h1>

      <p class="subtitle">
        Portal pembelajaran IPS terpadu berbasis roadmap
      </p>

      <div class="search">
        <input placeholder="Search or choose class..." />
      </div>

      <div class="actions">

        <!-- CLASS ROUTE -->
        <button onclick="location.hash='#class7'">Class 7</button>
        <button onclick="location.hash='#class8'">Class 8</button>
        <button onclick="location.hash='#class9'">Class 9</button>

        <!-- ROADMAP ROUTE (BEDA TOTAL) -->
        <button onclick="location.hash='#roadmap7'">Roadmap</button>

      </div>

    </main>

    <footer class="footer">
      © 2026 Moodles | All rights reserved | Nasrullah
    </footer>

  </div>
  `
}