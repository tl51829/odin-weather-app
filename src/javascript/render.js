export function updateData(data) {
    // resolvedAddress
    // datetime, tempmax, tempmin, temp, humidity, precip, precipprob, preciptype, snow, snowdepth, windspeed, sunrise, sunset, description
    document.getElementById('city-heading').textContent = data.resolvedAddress;

    for (let i = 0; i < 4; i++) {
        const current = data.days[i];
        document.getElementsByClassName('data')[i].innerHTML = `
            <div class='temp'>Temperature: ${current.temp}</div>
            <div class='humidity'>Humidity: ${current.humidity}</div>
            <div class='windspeed'>Wind Speed: ${current.windspeed}</div>
        `;
    }
}