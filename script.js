const pokemon_image = document.getElementById("pokemon_image")
const pokemon_number = document.getElementById("pokemon_number")
const pokemon_name = document.getElementById("pokemon_name")

const input_search = document.getElementById("input_search")

const btn_search = document.getElementById("btn-search")

const btn_prev = document.getElementById("btn-prev")
const btn_next = document.getElementById("btn-next")

let searchPokemon = 1

function renderPokemon(pokemon) {
    fetch(`https://pokeapi.co/api/v2/pokemon/${pokemon}`)
        .then((res) => res.json())
        .then((data) => {
            console.log(data.sprites.versions['generation-v']['black-white']['animated']['front_default'])
            pokemon_name.innerText = data.name
            pokemon_number.innerText = data.id
            pokemon_image.src = data.sprites.versions['generation-v']['black-white']['animated']['front_default']
            searchPokemon = data.id
        })
}

btn_search.addEventListener('click', function (e) {
    e.preventDefault()
    renderPokemon(input_search.value)
})

btn_next.addEventListener('click', () => {
    searchPokemon++
    renderPokemon(searchPokemon)
})

btn_prev.addEventListener('click', () => {
    if (searchPokemon > 1) {
        searchPokemon--
        renderPokemon(searchPokemon)
    }
})

renderPokemon()


