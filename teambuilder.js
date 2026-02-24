function search()
{
    const url = "https://pokeapi.co/api/v2/pokemon/";
    let input = document.getElementById("Name/ID").value;
    const apiLink = url+input;

    //Checks if the input is ID or Name
    if(!Number.isInteger(input)){
        input = input.toLowerCase();
    }

    const storedData = localStorage.getItem("pokemon_" + input);

    if(storedData){
        console.log("Using cached data");
        let pokemon = JSON.parse(storedData);
        console.log(storedData);
        processJSON(pokemon);
        return;
    }
    else{
        
        fetch(apiLink)
            .then(response=>{
                if(!response.ok){
                    throw new Error("Pokemon not found");
                }
                return response.json()
            })
            .then(data=>{

                console.log("Fetched from API");
                console.log(data);

                processJSON(data);

                const idKey = 'pokemon_' + data.id;
                const nameKey = 'pokemon_' + data.name;
                localStorage.setItem(idKey, JSON.stringify(data));
                localStorage.setItem(nameKey, JSON.stringify(data));
                
            })
            .catch(error=> console.error(error));
    }



    
}

function processJSON(pokemon){

    console.log(pokemon);

    let sprite = document.getElementById("sprite");
    let cry = document.getElementById("cry");
    let moveDropdowns = [
        document.getElementById('move1'),
        document.getElementById('move2'),
        document.getElementById('move3'),
        document.getElementById('move4')
    ];

    sprite.src = pokemon.sprites.front_default;

    cry.src=pokemon.cries.latest;
    cry.load();

    moveDropdowns.forEach(select=>select.innerHTML = '');

    pokemon.moves.forEach(moveObj =>{
        let moveName = moveObj.move.name;

        let option = document.createElement('option');
        option.value = moveName;
        option.textContent = moveName;

        moveDropdowns.forEach(select => select.appendChild(option.cloneNode(true)));
    });

    console.log(cry);
         
}

function addPoke(){
    let parentTag = document.getElementById("partyContainer");

    let newPoke = document.createElement("div");
    newPoke.classList.add('partyMember');

    let pokeImg = document.createElement("img");
    let sprite = document.getElementById("sprite");
    pokeImg.src = sprite.src;

    let move1_party = document.createElement("p");
    let move2_party = document.createElement("p");
    let move3_party = document.createElement("p");
    let move4_party = document.createElement("p");


    let move1 = document.getElementById("move1");
    let move2 = document.getElementById("move2");
    let move3 = document.getElementById("move3");
    let move4 = document.getElementById("move4");

    move1_party.textContent = move1.value;
    move2_party.textContent = move2.value;
    move3_party.textContent = move3.value;
    move4_party.textContent = move4.value;


    newPoke.appendChild(pokeImg);
    newPoke.appendChild(move1_party);
    newPoke.appendChild(move2_party);
    newPoke.appendChild(move3_party);
    newPoke.appendChild(move4_party);

    parentTag.appendChild(newPoke);


}
