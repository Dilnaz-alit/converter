
const gmailInput = document.getElementById('gmail_input')
const gmailButton = document.getElementById('gmail_button')
const gmailResult = document.getElementById('gmail_result')

gmailButton.onclick = () => {
    const value = gmailInput.value.trim()
    const gmailRegex = /^[a-zA-Z0-9._%+-]+@gmail\.com$/ 

    if (gmailRegex.test(value)) {
        gmailResult.style.color = "green"
        gmailResult.textContent = "Beaty Gmail!"
    } else {
        gmailResult.style.color = "red"
        gmailResult.textContent = "Bad Gmail!"
    }
}



// ghghghghghgh second -----------------

const childBlock = document.querySelector('.child_block');
const parentBlock = document.querySelector('.parent_block');

let leftMove = 0;
let topMove = 0;
let rightMove = 0;
let bottomMove = 0;

// границы
let maxRight = parentBlock.clientWidth - childBlock.offsetWidth;
let maxBottom = parentBlock.clientHeight - childBlock.offsetHeight;

function move() {

    if (leftMove < maxRight && topMove === 0) {
        leftMove = leftMove + 1;
        childBlock.style.left = `${leftMove}px`;
        requestAnimationFrame(move);
    }

    else if (leftMove === maxRight && topMove < maxBottom) {
        topMove = topMove + 1;
        childBlock.style.top = `${topMove}px`;
        requestAnimationFrame(move);
    } else if (topMove === maxBottom && leftMove > 0) {
        leftMove = leftMove - 1;
        childBlock.style.left = `${leftMove}px`;
        requestAnimationFrame(move);
    } else if (leftMove === 0 && topMove > 0) {
        topMove = topMove - 1;
        childBlock.style.top = `${topMove}px`;
        requestAnimationFrame(move);
    } else if (leftMove === 0 && topMove === 0) {
        requestAnimationFrame(move);
    }
}

move();

// -------------------------------------3333333333333333333333333333333333-------------------------

let seconds = 0;
let timer = null;

const secondsBlock = document.querySelector('#seconds');
const startBtn = document.querySelector('#start');
const stopBtn = document.querySelector('#stop');
const resetBtn = document.querySelector('#reset');

startBtn.addEventListener("click", () => {
    if (timer === null) {
        timer = setInterval(() => {
            seconds = seconds + 1;
            secondsBlock.textContent = seconds;
        }, 500);
    }
});

stopBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
});

resetBtn.addEventListener("click", () => {
    clearInterval(timer);
    timer = null;
    seconds = 0;
    secondsBlock.textContent = seconds;
});

//-------------JSON -------------------------------------------

// const named = document.querySelector('.name');
// const age = document.querySelector('.age');
// const statuses = document.querySelector('.status');
// const image = document.querySelector('.photo');
const cards = document.querySelector('.characters-list');

const requester = new XMLHttpRequest();
requester.open('GET', '../js/character.json');
requester.setRequestHeader('Content-type', 'application/json');
requester.send();

requester.onload = () => {
    const responce = JSON.parse(requester.response);

    cards.innerHTML = '';

    responce.forEach(char => {
        cards.innerHTML += `
        <div class="character-card">
            <img src="${char.img}" alt="${char.name}">
            <p>Имя: ${char.name}</p>
            <p>Возраст: ${char.age}</p>
            <p>Статус: ${char.status}</p>
        </div>`;
    });
};


    // const char = responce[0];

const bio = new XMLHttpRequest();
bio.open('GET', '../js/bio.json');
bio.setRequestHeader('Content-type', 'application/json');
bio.send();

bio.onload = () => {

    const bioFull = JSON.parse(bio.responseText);
    console.log(bioFull);
    
}
    

