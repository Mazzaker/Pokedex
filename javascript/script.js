const content = document.getElementById("content");
const pokeContainer = document.getElementById("pokeContainer");

let pokeArray = []


async function init(){
    pokeArray = await fillArray()
    renderContent()
}


function renderContent(){
    for(i=0;i<pokeArray.length;i++)
    content.innerHTML += htmlTemplate(i)
}

function htmlTemplate(i){
    return `
        <div id="pokeContainer" class="pokeContainer">
            <img src="${pokeArray[i].sprites.other.home.front_shiny}" alt="PokemonName">
            <p> 
                Name: ${pokeArray[i].name}
            </p>
            <div class="pokeTypes">
                ${listTypes(i)}
            </div>
        </div>
    `
}

function listTypes(i) {
    let types = "";

    for (let j = 0; j < pokeArray[i].types.length; j++) {
        let type = pokeArray[i].types[j].type.name;

        types += `<span class="pokeType ${type}">${type}</span>`;
    }

    return types;
}