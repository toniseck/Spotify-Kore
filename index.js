(() => {
  "use strict"
  const origin = "https://open.spotify.com"
  const id = "som-no-kore"
  const type = "(track|album|playlist|episode|show|artist)"
  const media = "([A-Za-z0-9]{22})"
  const uri = new RegExp("^spotify:" + type + ":" + media + "$")
  const path = new RegExp("^/(?:intl-[a-zA-Z-]+/)?(?:embed/)?" + type + "/" + media + "/?$")

  function parseSpotifyLink(input) {
    const value = input.trim()
    let match = uri.exec(value)
    if (!match) {
      let url
      try { url = new URL(value) } catch { return null }
      if (url.origin !== origin || url.username || url.password) return null
      match = path.exec(url.pathname)
    }
    if (!match) return null
    const [, kind, key] = match
    return { embed: origin + "/embed/" + kind + "/" + key, height: kind === "track" || kind === "episode" ? 152 : 352 }
  }

  function render(container) {
    const doc = container.ownerDocument
    const el = (tag, text) => {
      const node = doc.createElement(tag)
      if (text) node.textContent = text
      return node
    }
    const root = el("section")
    root.style.cssText = "display:grid;gap:12px;width:100%;max-width:760px;padding:12px"
    const title = el("h2", "Som no Kore")
    const info = el("p", "Cole o link de uma música, álbum, playlist ou podcast para abrir o player oficial do Spotify no painel.")
    const form = el("form")
    form.style.cssText = "display:flex;gap:8px;flex-wrap:wrap;align-items:end"
    const label = el("label", "Link do Spotify")
    label.style.cssText = "display:grid;gap:4px;flex:1 1 240px"
    const input = el("input")
    input.type = "text"
    input.placeholder = "https://open.spotify.com/playlist/…"
    input.autocomplete = "off"
    input.spellcheck = false
    input.required = true
    input.maxLength = 1024
    input.style.cssText = "width:100%;box-sizing:border-box;padding:8px;background:transparent;color:inherit;border:1px solid currentColor;border-radius:6px"
    const submit = el("button", "Abrir player")
    const stop = el("button", "Fechar player")
    submit.type = "submit"
    stop.type = "button"
    stop.hidden = true
    for (const button of [submit, stop]) button.style.cssText = "padding:8px 12px;background:transparent;color:inherit;border:1px solid currentColor;border-radius:6px"
    const status = el("p")
    status.setAttribute("role", "status")
    const slot = el("div")
    label.append(input)
    form.append(label, submit, stop)
    root.append(title, info, form, status, slot)
    container.append(root)
    stop.addEventListener("click", () => {
      slot.replaceChildren()
      stop.hidden = true
      status.textContent = "Player fechado."
    })
    form.addEventListener("submit", (event) => {
      event.preventDefault()
      const item = parseSpotifyLink(input.value)
      if (!item) {
        status.textContent = "Use um link de open.spotify.com ou um URI spotify: válido."
        return
      }
      const frame = el("iframe")
      frame.title = "Player oficial do Spotify"
      frame.style.cssText = "display:block;width:100%;border:0;border-radius:12px"
      frame.height = String(item.height)
      frame.allow = "autoplay; encrypted-media; fullscreen; picture-in-picture"
      frame.allowFullscreen = true
      frame.referrerPolicy = "no-referrer"
      frame.src = item.embed
      slot.replaceChildren(frame)
      stop.hidden = false
      status.textContent = "Player aberto. Em alguns ambientes, o Spotify pode oferecer apenas uma prévia."
    })
    return () => root.remove()
  }

  if (typeof kore !== "undefined") kore.registerPanel({ id, title: "Som no Kore", subtitle: "Player do Spotify", render })
  if (typeof module === "object" && module.exports) module.exports = { parseSpotifyLink }
})()
