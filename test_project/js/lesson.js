const tabBlocks = document.querySelectorAll('.tab_content_block');
const tabItems = document.querySelector('.tab_content_items');
const tabs = document.querySelectorAll('.tab_content_item');

const hideBlocks = () => {
  tabBlocks.forEach(block => {
    block.style.display = 'none'
  })
  tabs.forEach(btn => {
    btn.classList.remove('tab_content_item_active');
  })
}

const showBlock = (index = 0) => {
  tabBlocks[index].style.display = 'block';
  tabs[index].classList.add('tab_content_item_active')
}


hideBlocks();
showBlock(0);

tabItems.addEventListener('click', (event) => {
  if(event.target.tagName.toLowerCase() === 'button'){
    tabs.forEach((item, index) => {
      if(event.target == item){
        hideBlocks();
        showBlock(index);
      }
    })
  }
})

let currentIndex = 0;

function autoSlide() {
  currentIndex++;

  if (currentIndex >= tabBlocks.length) {
    currentIndex = 0; 
  }

  hideBlocks();
  showBlock(currentIndex);
}


let sliderInterval = setInterval(autoSlide, 5000);

///--------------------------------------------/////---------------------------

const usdInput = document.querySelector('#usd');
const somInput = document.querySelector('#som');
const eurInput = document.querySelector('#eur');

const converter = (element) => {
  element.oninput = () => {

    const requester = new XMLHttpRequest();
    requester.open('GET', '../js/converter.json');
    requester.send();

    requester.onload = () => {
      const response = JSON.parse(requester.responseText);
      const usd = response.usd; 
      const eur = response.eur; 

      if (element.value === '') {
        usdInput.value = '';
        somInput.value = '';
        eurInput.value = '';
        return;
      }
      if (element.id === 'som') {
        usdInput.value = (element.value / usd).toFixed(2);
        eurInput.value = (element.value / eur).toFixed(2);
      }if (element.id === 'usd') {
        somInput.value = (element.value * usd).toFixed(2);
        eurInput.value = ((element.value * usd) / eur).toFixed(2);
      }if (element.id === 'eur') {
        somInput.value = (element.value * eur).toFixed(2);
        usdInput.value = ((element.value * eur) / usd).toFixed(2);
      }
    }
  }
}

converter(somInput);
converter(usdInput);
converter(eurInput);
