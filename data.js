let news = document.querySelector('h1');
console.log(news);

let data = document.querySelector('input')
console.log(data);

data.addEventListener('input', ()=> {
    news.textContent += data.value
})
