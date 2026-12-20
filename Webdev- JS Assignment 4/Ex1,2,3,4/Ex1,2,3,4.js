const form = document.querySelector('#search-form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');

async function getRandomJoke() {
  try {
    const response = await fetch('https://api.chucknorris.io/jokes/random');
    const joke = await response.json();
    console.log(joke.value);
  } catch (error) {
    console.log(error.message);
  }
}

getRandomJoke();

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const value = input.value;

  try {
    const response = await fetch(`https://api.chucknorris.io/jokes/search?query=${value}`);
    const data = await response.json();
    showJokes(data.result);
  } catch (error) {
    console.log(error.message);
  }
});

function showJokes(jokes) {
  results.innerHTML = '';

  for (const joke of jokes) {
    const article = document.createElement('article');
    const p = document.createElement('p');
    p.innerText = joke.value;
    article.append(p);
    results.append(article);
  }
}
