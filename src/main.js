import "./styles/home.css"
import "./styles/roadmap.css"
import "./styles/detail.css"
import "./styles/classPage.css"
import "./styles/materi.css"

import { router } from "./router.js"

window.addEventListener("load", router)
window.addEventListener("hashchange", router)