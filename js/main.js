//**********************
// DOM Elements
//**********************
const rollButton = document.getElementById('rollButton');

//**********************
// Variables
//**********************


//**********************
// Functions
//**********************
function rollDice() {
    const numOfDice = document.getElementById('numDice').value;
    const diceResult = document.getElementById('diceResult');
    const diceImages = document.getElementById('images');

    const values = [];
    const images = [];

    for (let i = 0; i < numOfDice; i++) {
        const roll = Math.floor(Math.random() * 6) + 1;
        values.push(roll);
        images.push(`<img src="img/dice${roll}.png" alt="Dice ${roll}">`);
    }


    // Display results
    diceResult.textContent = `You rolled: ${values.join(', ')}`;
    diceImages.innerHTML = images.join('');
}

//**********************
// Event Listeners
//**********************
rollButton.addEventListener('click', rollDice);