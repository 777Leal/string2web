// Slideshow

const images = [
  "./assets/images/cel1.png",
  "./assets/images/cel2.png",
  "./assets/images/cel3.png"
]

let currentImage = 0

const slideImage = document.getElementById("slideImage")
const nextButton = document.getElementById("next")
const prevButton = document.getElementById("prev")

function showImage(index) {
  slideImage.src = images[index]
}

nextButton.addEventListener("click", () => {
  currentImage++

  if (currentImage >= images.length) {
    currentImage = 0
  }

  showImage(currentImage)
})

prevButton.addEventListener("click", () => {
  currentImage--

  if (currentImage < 0) {
    currentImage = images.length - 1
  }

  showImage(currentImage)
})

// Troca automática
setInterval(() => {
  currentImage++

  if (currentImage >= images.length) {
    currentImage = 0
  }

  showImage(currentImage)
}, 3000)

// Local Storage

const welcomeText = document.getElementById("welcomeText")
const changeNameButton = document.getElementById("changeName")

let userName = localStorage.getItem("userName")

if (!userName) {
  userName = prompt("Digite seu nome:")
  localStorage.setItem("userName", userName)
}

welcomeText.innerHTML = `Bem-vindo, ${userName}!`

changeNameButton.addEventListener("click", () => {
  const newName = prompt("Digite um novo nome:")

  if (newName) {
    localStorage.setItem("userName", newName)

    welcomeText.innerHTML = `Bem-vindo, ${newName}!`

    alert("Nome alterado com sucesso!")
  }
})

// Filtro de Produtos

const smartphones = [
  {
    nome: "JOVI X12",
    preco: 3999,
    imagem: "./assets/images/cel1.png"
  },

  {
    nome: "JOVI Ultra",
    preco: 5499,
    imagem: "./assets/images/cel2.png"
  },

  {
    nome: "JOVI Lite",
    preco: 2499,
    imagem: "./assets/images/cel3.png"
  }
]

const productsContainer = document.getElementById("productsContainer")

function renderProducts(productsArray) {

  productsContainer.innerHTML = ""

  productsArray.forEach((product) => {

    const card = document.createElement("div")
    card.classList.add("productCard")

    card.innerHTML = `
  <img src="${product.imagem}">

  <div class="productContent">

    <h3>${product.nome}</h3>

    <p>R$ ${product.preco}</p>

    <button class="favoriteButton">
      Favoritar
    </button>

  </div>
`

    productsContainer.appendChild(card)

    const favoriteButton = card.querySelector(".favoriteButton")

    favoriteButton.addEventListener("click", () => {

      alert(`${product.nome} favoritado!`)

      let favorites =
        JSON.parse(localStorage.getItem("favorites")) || []

      favorites.push(product)

      localStorage.setItem(
        "favorites",
        JSON.stringify(favorites)
      )
    })
  })
}

renderProducts(smartphones)

// Filtro de Pesquisa

const searchInput = document.getElementById("searchInput")

searchInput.addEventListener("input", () => {

  const value = searchInput.value.toLowerCase()

  const filteredProducts = smartphones.filter((product) => {
    return product.nome.toLowerCase().includes(value)
  })

  renderProducts(filteredProducts)
})

// Modo Noturno

const themeButton = document.getElementById("themeButton")

themeButton.addEventListener("click", () => {

  document.body.classList.toggle("darkMode")

  alert("Tema alterado!")
})

// API - Escolhemos a cotacao do Dolar

const dollarPrice = document.getElementById("dollarPrice")

async function getDollarPrice() {

  try {

    const response = await fetch(
      "https://economia.awesomeapi.com.br/json/last/USD-BRL"
    )

    const data = await response.json()

    const dollar = data.USDBRL.bid

    dollarPrice.innerHTML =
      `Dólar hoje: R$ ${Number(dollar).toFixed(2)}`

  } catch (error) {

    dollarPrice.innerHTML =
      "Erro ao carregar cotação."
  }
}

getDollarPrice()