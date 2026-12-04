class Vehicle 
{
    constructor(name, brand, type, cc, fuel, price, image) 
    {

        this.name = name;
        this.brand = brand;
        this.type = type;
        this.cc = cc;
        this.fuel = fuel;
        this.price = price;
        this.image = image;

    }
    getDetails() 
    {

        return "Brand: " + this.brand +
            " | Type: " + this.type +
            " | Engine: " + this.cc +
            " | Fuel: " + this.fuel +
            " | Price: " + this.price;

    }
}
class Car extends Vehicle 
{

    constructor(name, brand, type, cc, fuel, price, image) 
    {
        super(name, brand, type, cc, fuel, price, image);
    }

}
class Bike extends Vehicle 
{

    constructor(name, brand, type, cc, fuel, price, image) 
    {
        super(name, brand, type, cc, fuel, price, image);
    }

}

let vehicles = 
[

    new Car(
        "Toyota Innova Crysta",
        "Toyota",
        "MPV",
        "2393 cc",
        "Diesel",
        "₹19–26 Lakh",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSdWD1J2g3OozUlK6ybWyybQwitn_N0n5z-ZpB9M4uVBw&s=10"
    ),

    new Car(
        "Mercedes-Benz C-Class",
        "Mercedes-Benz",
        "Luxury Sedan",
        "1496 cc",
        "Petrol/Diesel",
        "₹58–64 Lakh",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQT2nBAg7Knq53ZFA4LBMbY1pxlTLnjxx9y2yjgCd4jUeoHM0MWeGz2Jzs&s=10"
    ),

    new Car(
        "Rolls-Royce Ghost",
        "Rolls-Royce",
        "Luxury Sedan",
        "6750 cc",
        "Petrol",
        "₹8.95–10.5 Crore",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQcU7yXGldhk43fqMZDVi_wwJ7k0c3f1tCzWjp7QXaGSg&s=10"
    ),

    new Bike(
        "Royal Enfield Classic 350",
        "Royal Enfield",
        "Cruiser",
        "349 cc",
        "Petrol",
        "₹1.93–2.30 Lakh",
        "https://www.bikewale.com/n/cw/ec/101487/classic-350-right-side-view-20.png?isig=0"
    ),

    new Bike(
        "Kawasaki Ninja ZX-10R",
        "Kawasaki",
        "Superbike",
        "998 cc",
        "Petrol",
        "₹18.5–19.5 Lakh",
        "https://i.pinimg.com/736x/6d/fa/ef/6dfaef3d91e285f4f609207fc8e1bdf4.jpg"
    ),

    new Bike(
        "Suzuki Hayabusa",
        "Suzuki",
        "Sports Bike",
        "1340 cc",
        "Petrol",
        "₹16–17 Lakh",
        "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSndtB5rcduFjLYQy9xb58im2KaSjTulQ32cwoUf-s0LQ&s=10"
    )

];
let vehicleContainer =
    document.getElementById("vehicleContainer");

let searchForm =
    document.getElementById("searchForm");

let searchInput =
    document.getElementById("searchInput");

let showAll =
    document.getElementById("showAll");

let resultCount =
    document.getElementById("resultCount");

// Function to Display Vehicles
function displayVehicles(vehicleList) 
{

    // Clear previous vehicle cards
    vehicleContainer.innerHTML = "";

    // Display each vehicle
    vehicleList.forEach(function(vehicle) 
    {

        // Create vehicle card
        let card = document.createElement("article");

        card.className = "vehicle-card";

        // Create vehicle image
        let image = document.createElement("img");

        image.src = vehicle.image;

        image.alt = vehicle.name;

        // Create vehicle title
        let title = document.createElement("h3");

        title.textContent = vehicle.name;

        // Create vehicle details
        let details = document.createElement("p");

        details.textContent = vehicle.getDetails();

        // Add elements to card
        card.appendChild(image);

        card.appendChild(title);

        card.appendChild(details);

        // Add card to vehicle container
        vehicleContainer.appendChild(card);

    });

    // Display result count
    resultCount.textContent =
        "Total Vehicles: " + vehicleList.length;

}


// Search Functionality
searchForm.addEventListener("submit", function(event) 
{

    // Prevent page refresh
    event.preventDefault();

    // Get search value
    let searchValue = searchInput.value.toLowerCase();

    // Filter vehicles
    let filteredVehicles = vehicles.filter(function(vehicle) 
    {

        return vehicle.name.toLowerCase().includes(searchValue) ||

            vehicle.brand.toLowerCase().includes(searchValue) ||

            vehicle.type.toLowerCase().includes(searchValue);

    });

    // Display matching vehicles
    displayVehicles(filteredVehicles);

});


// Show All Functionality
showAll.addEventListener("click", function() {

    // Clear search box
    searchInput.value = "";

    // Display all vehicles
    displayVehicles(vehicles);

});


// Display all vehicles when page loads
displayVehicles(vehicles);


