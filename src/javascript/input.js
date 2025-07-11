import App from './app.js';

const cityElement = document.getElementById("city");
cityElement.addEventListener("keypress", (e) => {
    if (e.key === 'Enter') {
        if (cityElement.value !== '') {
            App.fetchData(cityElement.value);
        }
    }
});