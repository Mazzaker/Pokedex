const apiURL = "https://pokeapi.co/api/v2/pokemon"


async function getPokeApi(){
    let response
    let pokeApi
    try{
        response = await fetch(apiURL)
        pokeApi = await response.json()
    }
    catch (error){
        console.log("someting went wrong by connecting to the API")
    }

    return pokeApi     
}

async function getPokeAmount(){
    let pokeApi = await getPokeApi()
    let pokeAmount = pokeApi.count

    return pokeAmount
}

async function getSinglePokeApi(i){
    let singlePokeApi
        try{
            response = await fetch(apiURL + `/${i}`)
            singlePokeApi = await response.json()
            return singlePokeApi  
        }
        catch (error){
            console.log("someting went wrong by connecting to the API")
        }
}

async function fillArray(){
    let pokeArray = []
    let singlePokeApi

    for(let i=1; i<31; i++){
        singlePokeApi = await getSinglePokeApi(i)
            pokeArray.push(singlePokeApi)
    }

    console.log(pokeArray)
    return pokeArray
}







