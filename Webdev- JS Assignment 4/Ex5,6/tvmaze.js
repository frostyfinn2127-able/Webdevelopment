const form = document.querySelector('#search-form');
const input = document.querySelector('#query');
const results = document.querySelector('#results');

form.addEventListener('submit', async (evt) => {
  evt.preventDefault();
  const value = input.value;

  try {
    const response = await fetch(`https://api.tvmaze.com/search/shows?q=${value}`);
    const tvShows = await response.json();
    console.log(tvShows);
    showResults(tvShows);
  } catch (error) {
    console.log(error.message);
  }
});

function showResults(tvShows) {
  results.innerHTML = '';

  for (const tvShow of tvShows) {
    const article = document.createElement('article');

    const h2 = document.createElement('h2');
    h2.innerText = tvShow.show.name;

    const link = document.createElement('a');
    link.href = tvShow.show.url;
    link.target = '_blank';
    link.innerText = 'Details';

    const img = document.createElement('img');
    if (tvShow.show.image) {
      img.src = tvShow.show.image.medium;
    } else {
      img.src = 'https://placehold.co/210x295?text=Not%20Found';
    }
    img.alt = tvShow.show.name;

    const summary = document.createElement('div');
    summary.innerHTML = tvShow.show.summary;

    article.append(h2, link, img, summary);
    results.append(article);
  }
}
