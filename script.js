
// Get elements from HTML

const container = document.getElementById("number-container");
const generateButton = document.getElementById("generate");
const clearButton = document.getElementById("clear");

// Get statistics elements

const fizzCount = document.getElementById("fizzCount");
const buzzCount = document.getElementById("buzzCount");
const fizzBuzzCount = document.getElementById("fizzBuzzCount");
const normalCount = document.getElementById("normalCount");

// Function to generate numbers

function generateNumbers() {

    // Get values from input fields

    let start = Number(document.getElementById("start").value);
    let end = Number(document.getElementById("end").value);
    let fizz = Number(document.getElementById("fizz").value);
    let buzz = Number(document.getElementById("buzz").value);

    // Check if the values are correct

    if (!Number.isInteger(start) ||
        !Number.isInteger(end) ||
        !Number.isInteger(fizz) ||
        !Number.isInteger(buzz) ||
        start < 1 ||
        end < 1 ||
        fizz < 1 ||
        buzz < 1 ||
        start > end) 
        { alert("Please enter valid positive whole numbers. Starting value must not be bigger than ending value."); return;}


    // Clear previous results

    container.innerHTML = "";

    // Reset statistics

    let fizzTotal = 0;
    let buzzTotal = 0;
    let fizzBuzzTotal = 0;
    let normalTotal = 0;

    // Generate numbers using a for loop

    for (let i = start; i <= end; i++) {

        // Create a new div

        let newDiv = document.createElement("div");

        // Give the div a unique ID

        newDiv.id = "myid" + i;

        // Check if the number divides by Fizz and Buzz

        if (i % fizz === 0 && i % buzz === 0) {

            let text = document.createElement("span");
            text.innerText = "FizzBuzz";
            text.classList.add("hidden-text");
            newDiv.appendChild(text);

            newDiv.classList.add("fizzbuzz");

            // Add Bulbasaur

            let pokemon1 = document.createElement("img");

            pokemon1.src = "https://purepng.com/public/uploads/medium/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527784620mjctj.png";

            pokemon1.alt = "Bulbasaur";

            pokemon1.classList.add("pokemon-icon");

            newDiv.appendChild(pokemon1);

            // Add Pikachu

            let pokemon2 = document.createElement("img");

            pokemon2.src = "https://purepng.com/public/uploads/small/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527784585gjwru.png";

            pokemon2.alt = "Pikachu";

            pokemon2.classList.add("pokemon-icon");

            newDiv.appendChild(pokemon2);

            fizzBuzzTotal++; } 
            
            else if (i % fizz === 0)
             { let text = document.createElement("span");
            text.innerText = "Fizz";
            text.classList.add("hidden-text");
            newDiv.appendChild(text);

            newDiv.classList.add("fizz");

            // Add Bulbasaur

            let pokemon = document.createElement("img");

            pokemon.src = "https://purepng.com/public/uploads/medium/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527784620mjctj.png";

            pokemon.alt = "Bulbasaur";

            pokemon.classList.add("pokemon-icon");

            newDiv.appendChild(pokemon);

            fizzTotal++; } 
            
            else if (i % buzz === 0) 
            { let text = document.createElement("span");
            text.innerText = "Buzz";
            text.classList.add("hidden-text");
            newDiv.appendChild(text);

            newDiv.classList.add("buzz");

            // Add Pikachu

            let pokemon = document.createElement("img");

            pokemon.src = "https://purepng.com/public/uploads/small/purepng.com-pokemonpokemonpocket-monsterspokemon-franchisefictional-speciesone-pokemonmany-pokemonone-pikachu-1701527784585gjwru.png";

            pokemon.alt = "Pikachu";

            pokemon.classList.add("pokemon-icon");

            newDiv.appendChild(pokemon);

            buzzTotal++; } 
        else { newDiv.innerText = i;
            newDiv.classList.add("normal");
            normalTotal++; }

        // Add the div to the page

        container.appendChild(newDiv);}

    // Update statistics

    fizzCount.innerText = fizzTotal;

    buzzCount.innerText = buzzTotal;

    fizzBuzzCount.innerText = fizzBuzzTotal;

    normalCount.innerText = normalTotal; }

// Function to clear all generated divs

function clearNumbers()
 { container.innerHTML = "";
    fizzCount.innerText = 0;
    buzzCount.innerText = 0;
    fizzBuzzCount.innerText = 0;
    normalCount.innerText = 0; }


// Add events to buttons

generateButton.addEventListener("click", generateNumbers);

clearButton.addEventListener("click", clearNumbers);


// Generate numbers when the page opens

generateNumbers();
