let covidData = [];

const api = 'https://api.rootnet.in/covid19-in/stats/latest';

function fetchData() {
    fetch(api)
        .then(response => {
            if (!response.ok) throw new Error('Data Not Found');
            return response.json();
        })
        .then(data => {
            covidData = data.data.regional;
            updateUI("India (Total)", data.data.summary);
        })
        .catch(error => {
            console.error('API Error:', error);
            document.querySelector('.total-case-num').innerText = "Error";
        });
}

function updateUI(locationName, stats) {
    document.querySelector('.total-case-num').innerText = stats.total.toLocaleString();
    document.querySelector('.active-case-num').innerText = (stats.total - stats.discharged - stats.deaths).toLocaleString();
    document.querySelector('.currently-Hospitalized-num').innerText = stats.confirmedCasesIndian.toLocaleString();
    document.querySelector('.recoverd-num').innerText = stats.discharged.toLocaleString();
    document.querySelector('.total-deth-num').innerText = stats.deaths.toLocaleString();
    
    const title = document.querySelector('h1') || document.createElement('h1');
    title.innerText = `Displaying: ${locationName}`;
    title.style.marginBottom = "20px";
    if(!document.querySelector('h1')) document.querySelector('.contair').prepend(title);
}

function searchProducts() {
    const searchValue = document.getElementById('search').value.toLowerCase();
    
    const result = covidData.find(state => 
        state.loc.toLowerCase().includes(searchValue)
    );

    if (result && searchValue !== "") {
        const stats = {
            total: result.totalConfirmed,
            discharged: result.discharged,
            deaths: result.deaths,
            confirmedCasesIndian: result.confirmedCasesIndian
        };
        updateUI(result.loc, stats);
    }
}

fetchData();