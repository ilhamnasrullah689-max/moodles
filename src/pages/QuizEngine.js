export function renderQuizEngine(type, hash) {
  const parts = hash.split("-")

  const kelas = parts[1]
  const temaIndex = parts[2]
  const subIndex = parts[3]

  document.querySelector("#app").innerHTML = `
    <div class="quiz-page">

      <header>
        <button onclick="history.back()">← Kembali</button>
        <h1>${type.toUpperCase()}</h1>
      </header>

      <section>

        <p>
          Ini halaman ${type} untuk:
          Kelas ${kelas}, Tema ${temaIndex}, Sub ${subIndex}
        </p>

        <p>
          (Di sini nanti kamu isi:
          quiz engine / materi lengkap / reflection system)
        </p>

      </section>

    </div>
  `
}