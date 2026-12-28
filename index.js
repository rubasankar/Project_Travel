const input = document.getElementById('searchInput');
const results = document.getElementById('results');
const intro = document.getElementById('intro');

const timeZones = {
  Australia: 'Australia/Sydney',
  Japan: 'Asia/Tokyo',
  Brazil: 'America/Sao_Paulo'
};

function card(place, zone) {
  const time = zone
    ? `<p class="time">Local time: ${new Date().toLocaleTimeString('en-US', { timeZone: zone })}</p>`
    : '';
  return `<div class="card">
    <img src="${place.imageUrl}" alt="${place.name}">
    <h3>${place.name}</h3>
    <p>${place.description}</p>
    ${time}
  </div>`;
}

function search() {
  const keyword = input.value.trim().toLowerCase();

  fetch('travel_recommendation_api.json')
    .then(response => response.json())
    .then(data => {
      console.log(data);
      let cards = [];

      if (['beach', 'beaches'].includes(keyword)) {
        cards = data.beaches.map(p => card(p));
      } else if (['temple', 'temples'].includes(keyword)) {
        cards = data.temples.map(p => card(p));
      } else {
        const all = ['country', 'countries'].includes(keyword);
        data.countries
          .filter(c => all || c.name.toLowerCase() === keyword)
          .forEach(c => c.cities.forEach(city =>
            cards.push(card(city, timeZones[c.name]))));
      }

      intro.hidden = true;
      results.innerHTML = cards.join('') ||
        '<div class="card"><p>No results. Try beach, temple or country.</p></div>';
    })
    .catch(error => console.error('Error:', error));
}

function clearResults() {
  input.value = '';
  results.innerHTML = '';
  intro.hidden = false;
}

document.getElementById('searchBtn').addEventListener('click', search);
document.getElementById('clearBtn').addEventListener('click', clearResults);