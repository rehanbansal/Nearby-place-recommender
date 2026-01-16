function findPlaces() {

    const type = document.getElementById("type").value;
    const location = document.getElementById("location").value;
    const resultDiv = document.getElementById("result");

    if (type === "" || location === "") {
        resultDiv.innerHTML = "Please enter all fields.";
        return;
    }

    const coords = location.split(" ");
    const userX = parseFloat(coords[0]);
    const userY = parseFloat(coords[1]);

    const places = [
        { name: "City Hospital", type: "hospital", x: 2, y: 3 },
        { name: "Green Restaurant", type: "restaurant", x: 5, y: 1 },
        { name: "Central ATM", type: "atm", x: 1, y: 2 },
        { name: "Tech Cafe", type: "restaurant", x: 4, y: 4 }
    ];

    let results = [];

    places.forEach(place => {
        if (place.type === type) {
            const dist = Math.sqrt(
                Math.pow(place.x - userX, 2) +
                Math.pow(place.y - userY, 2)
            );
            results.push({ name: place.name, distance: dist.toFixed(2) });
        }
    });

    if (results.length === 0) {
        resultDiv.innerHTML = "No places found.";
        return;
    }

    resultDiv.innerHTML = "<h3>Nearest Places:</h3>";
    results.forEach(r => {
        resultDiv.innerHTML += `<p>${r.name} - Distance: ${r.distance}</p>`;
    });
}
