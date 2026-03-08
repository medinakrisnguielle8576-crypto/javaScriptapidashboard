📂Project Documentation: Multi-API Dashboard

📖Overview

This project is a dynamic asynchronous web application that interacts with verious public API's.
It allows users to fetch and display data(images, facts, weather,etc.)istantly without refreshing the page.


🛠️ Key Technology Features
-Asynchronous JavaScript: utilizes async/await syntax for clean,non-blocking code.

-Modular Architecture:Impements speacialized "Formatter" function for each data source,ensureingthe UIlogic is seperated from the datta fetching logic.

-Error Managment: Features a robust try catch block to handel network issues and  HTTP errors(e.g.404 or 500 statuses) gracefully.

-Dynamic DOM Manipulation: Uses template literals to inject live data diredtly into the HTML container

🏗️Code Structure

The applicatioln logic is divided into three distinct  layers:

1.The Fetch engine (fetchData): A universal function that handels the request lifecycle (Loading -> Fetch -> Parse -> Format -> Display).

2. Formatters: a collection of arrowfunctions that map raw JSON datato spacific HTML structures.

3. The event layer: A series of events listener that trigger spacific API calls based on user interaction.

🚀APIs Integrated

| API Source      | Data Type    | Formatter Used      |
|-----------------|--------------|---------------------|
|CatFact.ninja    | Text         | catFormatter        |
|Dog.ceo          | Image        | doGFormatter        |
|OpenWeather      | Weather Data | weatherFormatter    |
|GitHub           | User Profile | gitHubUserFormatter |
|Offical Joke API | Q&A Text     | jokeFormatter       |



## Technologies
- Node.js
- JavaScript
- [Other technologies]

## Contributing
Pull requests are welcome. For major changes, please open an issue first.

## License
MIT

## Author
[Your Name]
