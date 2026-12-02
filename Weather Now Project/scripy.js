
var weatherData = {
    "delhi": {
        name: "Delhi",
        temperature: 32,
        condition: "Sunny",
        humidity: 45,
        wind: 12,
        feelsLike: 35
    },

    "mumbai": {
        name: "Mumbai",
        temperature: 29,
        condition: "Rainy",
        humidity: 80,
        wind: 18,
        feelsLike: 33
    },

    "jaipur": {
        name: "Jaipur",
        temperature: 35,
        condition: "Sunny",
        humidity: 30,
        wind: 10,
        feelsLike: 37
    },

    "greater noida": {
        name: "Greater Noida",
        temperature: 31,
        condition: "Partly Cloudy",
        humidity: 50,
        wind: 14,
        feelsLike: 33
    },

    "lucknow": {
        name: "Lucknow",
        temperature: 30,
        condition: "Cloudy",
        humidity: 65,
        wind: 11,
        feelsLike: 32
    },

    "dehradun": {
        name: "Dehradun",
        temperature: 25,
        condition: "Rainy",
        humidity: 75,
        wind: 9,
        feelsLike: 27
    },

    "chandigarh": {
        name: "Chandigarh",
        temperature: 28,
        condition: "Partly Cloudy",
        humidity: 55,
        wind: 13,
        feelsLike: 30
    },

    "agra": {
        name: "Agra",
        temperature: 34,
        condition: "Sunny",
        humidity: 35,
        wind: 10,
        feelsLike: 36
    },

    "kolkata": {
        name: "Kolkata",
        temperature: 30,
        condition: "Cloudy",
        humidity: 70,
        wind: 15,
        feelsLike: 33
    },

    "bangalore": {
        name: "Bangalore",
        temperature: 24,
        condition: "Partly Cloudy",
        humidity: 60,
        wind: 8,
        feelsLike: 25
    },

    "chennai": {
        name: "Chennai",
        temperature: 33,
        condition: "Sunny",
        humidity: 65,
        wind: 16,
        feelsLike: 37
    },

    "pune": {
        name: "Pune",
        temperature: 27,
        condition: "Rainy",
        humidity: 70,
        wind: 12,
        feelsLike: 29
    }
};


// Get weather icon
function getIcon(condition) {

    if (condition === "Sunny") {
        return "☀️";
    }
    else if (condition === "Cloudy") {
        return "☁️";
    }
    else if (condition === "Rainy") {
        return "🌧️";
    }
    else {
        return "⛅";
    }

}


function validateCity(city) {

    city = city.trim();

    if (city === "") {
        return "Please enter a city name.";
    }

    for (var i = 0; i < city.length; i++) {

        var letter = city[i];

        if (
            (letter >= "A" && letter <= "Z") ||
            (letter >= "a" && letter <= "z") ||
            letter === " " ||
            letter === "." ||
            letter === "-"
        ) {
            continue;
        }
        else {
            return "Please enter a valid city name.";
        }

    }

    return "";

}
 
function findCity(name) {

    name = name.toLowerCase();

    if (weatherData[name]) {
        return weatherData[name];
    }
    else {
        return null;
    }

}

function showMessage(message, type) {

    var messageBox = document.getElementById("message");

    messageBox.textContent = message;
    messageBox.className = "message";

    if (type === "success") {
        messageBox.classList.add("success");
    }

}


function renderResult(city) {

    var result = document.getElementById("result");

    result.innerHTML =
        '<div class="result-card">' +

            '<div class="result-main">' +

                '<span class="weather-icon">' +
                    getIcon(city.condition) +
                '</span>' +

                '<div>' +
                    '<h3>' + city.name + '</h3>' +
                    '<p>' + city.condition + '</p>' +
                    '<p class="temperature">' +
                        city.temperature + '°C' +
                    '</p>' +
                '</div>' +

            '</div>' +

            '<div class="stats">' +

                '<div class="stat">' +
                    '<h4>Humidity</h4>' +
                    '<p>' + city.humidity + '%</p>' +
                '</div>' +

                '<div class="stat">' +
                    '<h4>Wind Speed</h4>' +
                    '<p>' + city.wind + ' km/h</p>' +
                '</div>' +

                '<div class="stat">' +
                    '<h4>Feels Like</h4>' +
                    '<p>' + city.feelsLike + '°C</p>' +
                '</div>' +

            '</div>' +

        '</div>';

}


function createCard(city) {

    var card = document.createElement("article");

    card.className = "card";

    card.innerHTML =

        '<div class="card-top">' +
            '<h3>' + city.name + '</h3>' +
            '<span class="weather-icon">' +
                getIcon(city.condition) +
            '</span>' +
        '</div>' +

        '<p>' + city.condition + '</p>' +

        '<p><strong>' + city.temperature + '°C</strong></p>' +

        '<p>Humidity: ' + city.humidity + '%</p>' +

        '<p>Wind: ' + city.wind + ' km/h</p>';

    return card;

}


function renderCards(filter) {

    var cardGrid = document.getElementById("cardGrid");

    cardGrid.innerHTML = "";

    for (var city in weatherData) {

        var currentCity = weatherData[city];

        if (filter === "all" || currentCity.condition === filter) {

            var card = createCard(currentCity);

            cardGrid.appendChild(card);

        }

    }

}



function performSearch(cityName) {

    var error = validateCity(cityName);

    if (error !== "") {

        showMessage(error, "error");

        document.getElementById("result").innerHTML = "";

        return;

    }

    var city = findCity(cityName);

    if (city === null) {

        showMessage("City not found. Please try another city.", "error");

        document.getElementById("result").innerHTML = "";

    }
    else {

        showMessage("Weather found successfully!", "success");

        renderResult(city);

    }

}


var searchForm = document.getElementById("searchForm");

searchForm.addEventListener("submit", function(event) {

    event.preventDefault();

    var cityInput = document.getElementById("cityInput");

    performSearch(cityInput.value);

});


var filterButtons = document.querySelectorAll(".filter");

for (var i = 0; i < filterButtons.length; i++) {

    filterButtons[i].addEventListener("click", function() {

        var selectedFilter = this.getAttribute("data-filter");

        for (var j = 0; j < filterButtons.length; j++) {
            filterButtons[j].classList.remove("active");
        }

        this.classList.add("active");

        renderCards(selectedFilter);

    });

}


var menuToggle = document.getElementById("menuToggle");

var navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", function() {

    navLinks.classList.toggle("show");

});


var links = navLinks.querySelectorAll("a");

for (var i = 0; i < links.length; i++) {

    links[i].addEventListener("click", function() {

        navLinks.classList.remove("show");

    });

}


renderCards("all");
