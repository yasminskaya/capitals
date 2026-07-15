const countries = [
    { country: "Argentina", capital: "Buenos Aires" },
    { country: "Bolivia", capital: "La Paz" },
    { country: "Brazil", capital: "Brasilia" },
    { country: "Chile", capital: "Santiago" },
    { country: "Colombia", capital: "Bogota" },
    { country: "Ecuador", capital: "Quito" },
    { country: "Guyana", capital: "Georgetown" },
    { country: "Paraguay", capital: "Asuncion" },
    { country: "Peru", capital: "Lima" },
    { country: "Suriname", capital: "Paramaribo" },
    { country: "Uruguay", capital: "Montevideo" },
    { country: "Venezuela", capital: "Caracas" },
    { country: "Antigua and Barbuda", capital: "St Johns" },
    { country: "Bahamas", capital: "Nassau" },
    { country: "Barbados", capital: "Bridgetown" },
    { country: "Belize", capital: "Belmopan" },
    { country: "Canada", capital: "Ottawa" },
    { country: "Costa Rica", capital: "San Jose" },
    { country: "Cuba", capital: "Havana" },
    { country: "Dominica", capital: "Roseau" },
    { country: "Dominican Republic", capital: "Santo Domingo" },
    { country: "El Salvador", capital: "San Salvador" },
    { country: "Grenada", capital: "St Georges" },
    { country: "Guatemala", capital: "Guatemala City" },
    { country: "Haiti", capital: "Port au Prince" },
    { country: "Honduras", capital: "Tegucigalpa" },
    { country: "Jamaica", capital: "Kingston" },
    { country: "Mexico", capital: "Mexico City" },
    { country: "Nicaragua", capital: "Managua" },
    { country: "Panama", capital: "Panama City" },
    { country: "Saint Kitts and Nevis", capital: "Basseterre" },
    { country: "Saint Lucia", capital: "Castries" },
    { country: "Saint Vincent & Grenadines", capital: "Kingstown" },
    { country: "Trinidad and Tobago", capital: "Port of Spain" },
    { country: "United States of America", capital: "Washington DC" },
    { country: "Australia", capital: "Canberra" },
    { country: "Fiji", capital: "Suva" },
    { country: "Kiribati", capital: "Tarawa" },
    { country: "Micronesia", capital: "Palikir" },
    { country: "Nauru", capital: "Yaren" },
    { country: "New Zealand", capital: "Wellington" },
    { country: "Palau", capital: "Ngerulmud" },
    { country: "Papua New Guinea", capital: "Port Moresby" },
    { country: "Samoa", capital: "Apia" },
    { country: "Marshall Islands", capital: "Majuro" },
    { country: "Solomon Islands", capital: "Honiara" },
    { country: "Tonga", capital: "Nukualofa" },
    { country: "Tuvalu", capital: "Funafuti" },
    { country: "Vanuatu", capital: "Port Vila" },
    { country: "Albania", capital: "Tirana" },
    { country: "Andorra", capital: "Andorra la Vella" },
    { country: "Austria", capital: "Vienna" },
    { country: "Belarus", capital: "Minsk" },
    { country: "Belgium", capital: "Brussels" },
    { country: "Bosnia and Herzegovina", capital: "Sarajevo" },
    { country: "Bulgaria", capital: "Sofia" },
    { country: "Croatia", capital: "Zagreb" },
    { country: "Cyprus", capital: "Nicosia" },
    { country: "Czechia", capital: "Prague" },
    { country: "Denmark", capital: "Copenhagen" },
    { country: "Estonia", capital: "Tallinn" },
    { country: "Finland", capital: "Helsinki" },
    { country: "France", capital: "Paris" },
    { country: "Germany", capital: "Berlin" },
    { country: "Greece", capital: "Athens" },
    { country: "Hungary", capital: "Budapest" },
    { country: "Iceland", capital: "Reykjavik" },
    { country: "Ireland", capital: "Dublin" },
    { country: "Italy", capital: "Rome" },
    { country: "Kosovo", capital: "Pristina" },
    { country: "Latvia", capital: "Riga" },
    { country: "Liechtenstein", capital: "Vaduz" },
    { country: "Lithuania", capital: "Vilnius" },
    { country: "Luxembourg", capital: "Luxembourg" },
    { country: "Malta", capital: "Valletta" },
    { country: "Moldova", capital: "Chisinau" },
    { country: "Monaco", capital: "Monaco" },
    { country: "Montenegro", capital: "Podgorica" },
    { country: "Netherlands", capital: "Amsterdam" },
    { country: "North Macedonia", capital: "Skopje" },
    { country: "Norway", capital: "Oslo" },
    { country: "Poland", capital: "Warsaw" },
    { country: "Portugal", capital: "Lisbon" },
    { country: "Romania", capital: "Bucharest" },
    { country: "San Marino", capital: "San Marino" },
    { country: "Serbia", capital: "Belgrade" },
    { country: "Slovakia", capital: "Bratislava" },
    { country: "Slovenia", capital: "Ljubljana" },
    { country: "Spain", capital: "Madrid" },
    { country: "Sweden", capital: "Stockholm" },
    { country: "Switzerland", capital: "Bern" },
    { country: "Ukraine", capital: "Kyiv" },
    { country: "United Kingdom", capital: "London" },
    { country: "Vatican City", capital: "Vatican City" },
    { country: "Afghanistan", capital: "Kabul" },
    { country: "Armenia", capital: "Yerevan" },
    { country: "Azerbaijan", capital: "Baku" },
    { country: "Bahrain", capital: "Manama" },
    { country: "Bangladesh", capital: "Dhaka" },
    { country: "Bhutan", capital: "Thimphu" },
    { country: "Brunei", capital: "Bandar Seri Begawan" },
    { country: "Cambodia", capital: "Phnom Penh" },
    { country: "Timor-Leste", capital: "Dili" },
    { country: "Georgia", capital: "Tbilisi" },
    { country: "India", capital: "New Delhi" },
    { country: "Indonesia", capital: "Jakarta" },
    { country: "Iran", capital: "Tehran" },
    { country: "Iraq", capital: "Baghdad" },
    { country: "Israel", capital: "Jerusalem" },
    { country: "Japan", capital: "Tokyo" },
    { country: "Jordan", capital: "Amman" },
    { country: "Kazakhstan", capital: "Astana" },
    { country: "Kuwait", capital: "Kuwait City" },
    { country: "Kyrgyzstan", capital: "Bishkek" },
    { country: "Laos", capital: "Vientiane" },
    { country: "Lebanon", capital: "Beirut" },
    { country: "Malaysia", capital: "Kuala Lumpur" },
    { country: "Maldives", capital: "Male" },
    { country: "Mongolia", capital: "Ulaanbaatar" },
    { country: "Myanmar", capital: "Naypyidaw" },
    { country: "Nepal", capital: "Kathmandu" },
    { country: "North Korea", capital: "Pyongyang" },
    { country: "Oman", capital: "Muscat" },
    { country: "Palestine", capital: "Ramallah" },
    { country: "Pakistan", capital: "Islamabad" },
    { country: "People's Republic of China", capital: "Beijing" },
    { country: "Qatar", capital: "Doha" },
    { country: "Russia", capital: "Moscow" },
    { country: "Saudi Arabia", capital: "Riyadh" },
    { country: "Singapore", capital: "Singapore" },
    { country: "South Korea", capital: "Seoul" },
    { country: "Sri Lanka", capital: "Sri Jayawardenepura Kotte" },
    { country: "Syria", capital: "Damascus" },
    { country: "Tajikistan", capital: "Dushanbe" },
    { country: "Thailand", capital: "Bangkok" },
    { country: "Philippines", capital: "Manila" },
    { country: "Taiwan", capital: "Taipei" },
    { country: "Turkiye", capital: "Ankara" },
    { country: "Turkmenistan", capital: "Ashgabat" },
    { country: "United Arab Emirates", capital: "Abu Dhabi" },
    { country: "Uzbekistan", capital: "Tashkent" },
    { country: "Vietnam", capital: "Hanoi" },
    { country: "Yemen", capital: "Sana a" },
    { country: "Algeria", capital: "Algiers" },
    { country: "Angola", capital: "Luanda" },
    { country: "Benin", capital: "Porto Novo" },
    { country: "Botswana", capital: "Gaborone" },
    { country: "Burkina Faso", capital: "Ouagadougou" },
    { country: "Burundi", capital: "Gitega" },
    { country: "Cameroon", capital: "Yaounde" },
    { country: "Cabo Verde", capital: "Praia" },
    { country: "Central African Republic", capital: "Bangui" },
    { country: "Chad", capital: "NDjamena" },
    { country: "Comoros", capital: "Moroni" },
    { country: "Cote d'Ivoire", capital: "Yamoussoukro" },
    { country: "Democratic Republic of Congo", capital: "Kinshasa" },
    { country: "Djibouti", capital: "Djibouti" },
    { country: "Egypt", capital: "Cairo" },
    { country: "Equatorial Guinea", capital: "Ciudad de la Paz" },
    { country: "Eritrea", capital: "Asmara" },
    { country: "Ethiopia", capital: "Addis Ababa" },
    { country: "Gabon", capital: "Libreville" },
    { country: "Ghana", capital: "Accra" },
    { country: "Guinea", capital: "Conakry" },
    { country: "Guinea-Bissau", capital: "Bissau" },
    { country: "Kenya", capital: "Nairobi" },
    { country: "Lesotho", capital: "Maseru" },
    { country: "Liberia", capital: "Monrovia" },
    { country: "Libya", capital: "Tripoli" },
    { country: "Madagascar", capital: "Antananarivo" },
    { country: "Malawi", capital: "Lilongwe" },
    { country: "Mali", capital: "Bamako" },
    { country: "Mauritania", capital: "Nouakchott" },
    { country: "Mauritius", capital: "Port Louis" },
    { country: "Morocco", capital: "Rabat" },
    { country: "Mozambique", capital: "Maputo" },
    { country: "Namibia", capital: "Windhoek" },
    { country: "Niger", capital: "Niamey" },
    { country: "Nigeria", capital: "Abuja" },
    { country: "Rep. of the Congo", capital: "Brazzaville" },
    { country: "Rwanda", capital: "Kigali" },
    { country: "Sao Tome and Principe", capital: "Sao Tome" },
    { country: "Senegal", capital: "Dakar" },
    { country: "Seychelles", capital: "Victoria" },
    { country: "Sierra Leone", capital: "Freetown" },
    { country: "Somalia", capital: "Mogadishu" },
    { country: "South Africa", capital: "Pretoria" },
    { country: "Sudan", capital: "Khartoum" },
    { country: "Eswatini", capital: "Mbabane" },
    { country: "Tanzania", capital: "Dodoma" },
    { country: "The Gambia", capital: "Banjul" },
    { country: "Togo", capital: "Lome" },
    { country: "Tunisia", capital: "Tunis" },
    { country: "Uganda", capital: "Kampala" },
    { country: "Zambia", capital: "Lusaka" },
    { country: "Zimbabwe", capital: "Harare" },
    { country: "South Sudan", capital: "Juba" },

];

// Fisher-Yates shuffle (randomises order properly)
function shuffle(array) {
    for (let i = array.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [array[i], array[j]] = [array[j], array[i]];
    }
    return array;
}

// shuffle once at start
shuffle(countries);

let current = 0;

const countryEl = document.getElementById("country");
const answerEl = document.getElementById("answer");
const progressEl = document.getElementById("progress");

function normalize(text) {
    return text
        .trim()
        .toLowerCase()
        .replace(/\s+/g, " ");
}

function showCountry() {
    countryEl.textContent = countries[current].country;
    progressEl.textContent = `${current + 1} of ${countries.length}`;
    answerEl.focus();
}

function checkAnswer() {
    const guess = normalize(answerEl.value);
    const correct = normalize(countries[current].capital);

    if (guess === correct) {
        current++;
        answerEl.value = "";

        if (current >= countries.length) {
            countryEl.textContent = "Quiz Complete!";
            progressEl.textContent = "";
            answerEl.style.display = "none";
            return;
        }

        showCountry();
    }
}

answerEl.addEventListener("input", checkAnswer);

showCountry();