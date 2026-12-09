const { test } = require("node:test")
const assert = require("node:assert/strict")
const { readFileSync }=require("node:fs")
const vm=require("node:vm")
const { parseSpotifyLink }=require("./index.js")
const key="7makk4oTQel546B0PZlDM5"
test("normaliza links e URIs oficiais, excluindo rastreio",()=>{
 assert.deepEqual(parseSpotifyLink("https://open.spotify.com/intl-pt/embed/playlist/"+key+"?si=x"),{embed:"https://open.spotify.com/embed/playlist/"+key,height:352})
 assert.equal(parseSpotifyLink("spotify:episode:"+key).height,152)
 for (const link of ["https://open.spotify.com.evil.test/track/"+key,"https://x@open.spotify.com/track/"+key,"http://open.spotify.com/track/"+key,"https://open.spotify.com/login","spotify:track:bad","javascript:alert(1)"]) assert.equal(parseSpotifyLink(link),null)
})
test("cria iframe somente após envio e permite removê-lo",()=>{
 let panel
 class E {
  constructor(tag){this.tag=tag;this.style={};this.children=[];this.events={};this.value=""}
  append(...children){this.children.push(...children)}
  replaceChildren(...children){this.children=children}
  setAttribute(){}
  addEventListener(name,fn){this.events[name]=fn}
  remove(){this.removed=true}
 }
 const host=new E("main")
 host.ownerDocument={createElement:t=>new E(t)}
 vm.runInNewContext(readFileSync("index.js","utf8"),{URL,kore:{registerPanel:p=>{panel=p}}})
 const manifest=JSON.parse(readFileSync("kore.json","utf8"))
 assert.equal(panel.id,manifest.id)
 assert.equal(manifest.entry_js,"index.js")
 const cleanup=panel.render(host)
 const flat=n=>[n,...n.children.flatMap(flat)]
 assert.equal(flat(host).some(n=>n.tag==="iframe"),false)
 const input=flat(host).find(n=>n.tag==="input")
 const form=flat(host).find(n=>n.tag==="form")
 input.value="spotify:episode:"+key
 form.events.submit({preventDefault(){}})
 const frame=flat(host).find(n=>n.tag==="iframe")
 assert.equal(frame.src,"https://open.spotify.com/embed/episode/"+key)
 assert.match(frame.allow,/encrypted-media/)
 flat(host).filter(n=>n.tag==="button")[1].events.click()
 assert.equal(flat(host).some(n=>n.tag==="iframe"),false)
 cleanup()
 assert.equal(host.children[0].removed,true)
})
