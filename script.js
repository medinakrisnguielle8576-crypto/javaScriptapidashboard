async function fetchData(url, containerId, formatter) {
  const container = document.getElementById(containerId);
  container.innerHTML = "Loading...";//fedbackfor user
  try {
    const response = await fetch(url);
    if (!response.ok) throw new Error(`HTTP error! status: ${response.status}`);
    const data = await response.json();
    container.innerHTML = formatter(data);//use formatter to display data
  } catch (error) {
    container.innerHTML = `<b style="color:red;">Error: ${error.message}</b>`;
  }
}



  //define formatters for each API
const catFormatter = (data) => `<em>${data.fact}</em>`;
const dogFormatter = (data) => `<img src="${data.message}" alt="A dog displayed against a neutral background" style="max-width:100%;height:auto;">`;
const weatherFormatter = (data) => `<b>${data.name}:</b> ${data.weather[0].description}, Temp: ${data.main.temp}°C`;
const currencyFormatter = (data) => Object.entries(data.rates).slice(0,5).map(([currency, rate]) => `<div><b>${currency}:</b> ${rate}</div>`).join("");
const moviesFormatter= (data) => data.results.slice(0,5).map(movie => `<div><b>${movie.title}</b> (${movie.release_date})</div>`).join("");
const gitHubUserFormatter = (data) => `<div><img src="${data.avatar_url}" alt="GitHub user profile avatar for ${data.login}" style="width:50px;height:50px;border-radius:50%;"><b>${data.login}</b></div>`;
const jokeFormatter = (data) => `<div><b>${data.setup}</b><br>${data.punchline}</div>`;
const publicApiFormatter = (data) => data.entries.slice(0,5).map(api => `<div><b>${api.API}:</b> ${api.Description}</div>`).join("");

//Configure all API details in one  object
const apiConfig = {
  cat: {
    url: "https://catfact.ninja/fact", formatter: catFormatter, buttonId: "btn-cat", containerId: "container-cat"
  },
  dog: {    
    url: "https://dog.ceo/api/breeds/image/random", formatter: dogFormatter, buttonId: "btn-dog", containerId: "container-dog"
  },
  weather: {
    url: "https://api.openweathermap.org/data/2.5/weather?q=New%20York&appid=YOUR_API_KEY&units=metric", formatter: weatherFormatter, buttonId: "btn-weather", containerId: "container-weather"
  },
  currency: {   
    url: "https://api.exchangerate-api.com/v4/latest/USD", formatter: currencyFormatter, buttonId: "btn-currency", containerId: "container-currency"
  },
  movies: {
    url: "https://api.themoviedb.org/3/trending/movie/week?api_key=YOUR_API_KEY", formatter: moviesFormatter, buttonId: "btn-movies", containerId: "container-movies"
  },
  gitHubUser: { 
    url: "https://api.github.com/users/octocat", formatter: gitHubUserFormatter, buttonId: "btn-gitUser", containerId: "container-githubuser"
  },
  joke: {
    url: "https://official-joke-api.appspot.com/random_joke", formatter: jokeFormatter, buttonId: "btn-joke", containerId: "container-joke"
  },
  publicApi: {
    url: "https://api.publicapis.org/entries", formatter: publicApiFormatter, buttonId: "btn-pubicapi", containerId: "container-publicapi"
  }
};

//Initialize all buttons with their respective API calls
Object.values(apiConfig).forEach(({ url, formatter, buttonId, containerId }) => {
  document.getElementById(buttonId).addEventListener("click", () => fetchData(url, containerId, formatter));
});

