import { updateData } from './render.js';

export default class App {
    static fetchData(city) {
        fetch(`https://weather.visualcrossing.com/VisualCrossingWebServices/rest/services/timeline/${city}?key=EUARJBCAKP7YR8H9MLKTQJM8J`, {
            mode: 'cors'
        })
        .then(function(response) {
            // Successful response :)
            return response.json();
        })
        .then(function(response) {
            updateData(response);
        })
        .catch(function(err) {
            // Error :(
            console.log(err);
        });
    }
}
