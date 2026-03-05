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
const dogFormatter = (data) => `<img src="${data.message}" alt="Dog Image" style="max-width:100%;height:auto;">`;
const weatherFormatter = (data) => `<b>${data.name}:</b> ${data.weather[0].description}, Temp: ${data.main.temp}°C`;
const currencyFormatter = (data) => Object.entries(data.rates).slice(0,5).map(([currency, rate]) => `<div><b>${currency}:</b> ${rate}</div>`).join("");
const moviesFormatter = (data) => data.results.slice(0,5).map(movie => `<div><b>${movie.title}</b> (${movie.release_date})</div>`).join("");
const gitHubUserFormatter = (data) => `<div><img src="${data.avatar_url}" alt="Avatar" style="width:50px;height:50px;border-radius:50%;"><b>${data.login}</b></div>`;
const jokeFormatter = (data) => `<div><b>${data.setup}</b><br>${data.punchline}</div>`;
const publicApiFormatter = (data) => data.entries.slice(0,5).map(api => `<div><b>${api.API}:</b> ${api.Description}</div>`).join("");

//attach event listeners to buttons
document.getElementById("btn-cat").addEventListener("click", () => fetchData("https://catfact.ninja/fact", "container-cat", catFormatter));
document.getElementById("btn-dog").addEventListener("click", () => fetchData("https://dog.ceo/api/breeds/image/random", "container-dog", dogFormatter));
document.getElementById("btn-weather").addEventListener("click", () => fetchData("https://api.openweathermap.org/data/2.5/weather?q=London&appid=YOUR_API_KEY&units=metric", "container-weather", weatherFormatter));
document.getElementById("btn-currency").addEventListener("click", () => fetchData("https://api.exchangerate-api.com/v4/latest/USD", "container-currency", currencyFormatter));
document.getElementById("btn-movies").addEventListener("click", () => fetchData("https://api.themoviedb.org/3/trending/movie/week?api_key=YOUR_API_KEY", "container-movies", moviesFormatter));
document.getElementById("btn-gitUser").addEventListener("click", () => fetchData("https://api.github.com/users/octocat", "container-githubuser", gitHubUserFormatter));
document.getElementById("btn-joke").addEventListener("click", () => fetchData("https://official-joke-api.appspot.com/random_joke", "container-joke", jokeFormatter));
document.getElementById("btn-pubicapi").addEventListener("click", () => fetchData("https://api.publicapis.org/entries", "container-publicapi", publicApiFormatter));
