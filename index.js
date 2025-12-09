// Setting card variables
let firstCard = 10;
let secondCard = 4;
// let sum = firstCard + secondCard;

let cards = [firstCard, secondCard];
let sum = cards[0] + cards[1];

// Boolean variables
let hasBlackJack = false;
let isAlive = true;

// Other variables
let message = "";

// HTML Components
let messageEl = document.querySelector("#message-el");
let cardEl = document.querySelector("#cards-el");
let sumEl = document.querySelector("#sum-el");

// Functions
function startGame() {
    renderGame();
}
    
function renderGame() {

    // Display card element
    cardEl.textContent = "Cards: " + cards[0] + ", " + cards[1];

    // Display sum element
    sumEl.textContent = "Sum: " + sum;

    // Determine blackjack condition
    // If card sum is less than 21, the player can draw a new card
    if (sum <= 20)
        messageEl.textContent = "Do you want to draw a new card?";

    // If card sum is equal to 21, the player gets blackjack
    else if (sum === 21) {
        messageEl.textContent = "You've got Blackjack!";
        hasBlackJack = true;
    } 
    
    // If card sum is over 21, the player looses.
    else {
        messageEl.textContent = "You're out of the game!";
        isAlive = false;
    }

}

function newCard() {

    // Create card variable
    let card = 5;

    // Add card to the sum of total cards
    sum += card;

    // Add card to deck
    cards.push(card);

    // Determine blackjack condition
    renderGame();
}