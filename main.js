let wrapper = document.querySelector(".wrapper")

let son = 0

let div = document.createElement("div")
div.style.display = "flex"
div.style.flexDirection = "column"
div.style.gap = "20px"
div.style.justifyContent = "center"
div.style.alignItems = "center"
div.style.width = "100%"
div.style.height = "100vh"
div.style.fontSize = "40px"
div.style.backgroundColor = "blue"
div.style.color = "white"

wrapper.append(div)

let counter = document.createElement("div")
counter.style.display = "flex"
counter.style.gap = "20px"
counter.style.cursor = "pointer"

counter.innerHTML = `
  <p class="plus">+</p>
  <p class="raqam">0</p>
  <p class="minus">-</p>
  <p class="reset">reset</p>
`

div.append(counter)

let plus = counter.querySelector(".plus")
let minus = counter.querySelector(".minus")
let raqam = counter.querySelector(".raqam")
let reset = counter.querySelector(".reset")

plus.onclick = () => {
  son++
  raqam.textContent = son
}

minus.onclick = () => {
  son--
  raqam.textContent = son
}

reset.onclick = () => {
  son = 0
  raqam.textContent = son
}

let img = document.createElement("img")
img.src = "https://picsum.photos/300"

let text = document.createElement("p")
text.textContent = "Azimjun"

let show = document.createElement("button")
show.textContent = "show"

let hide = document.createElement("button")
hide.textContent = "hide"

div.append(show, hide, img, text)

show.onclick = () => {
  img.style.display = "none"
  text.style.display = "none"
}

hide.onclick = () => {
  img.style.display = "block"
  text.style.display = "block"
}

