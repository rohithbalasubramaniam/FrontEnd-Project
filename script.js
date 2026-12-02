
// Vehicle Class

class Vehicle {

    constructor(name, brand, type, cc, fuel, price, image) {

        this.name = name;
        this.brand = brand;
        this.type = type;
        this.cc = cc;
        this.fuel = fuel;
        this.price = price;
        this.image = image;

    }

}


// Car Class

class Car extends Vehicle {

    constructor(name, brand, type, cc, fuel, price, image) {

        super(name, brand, type, cc, fuel, price, image);

    }

}


// Bike Class

class Bike extends Vehicle {

    constructor(name, brand, type, cc, fuel, price, image) {

        super(name, brand, type, cc, fuel, price, image);

    }

}


// Vehicle Objects

let vehicles = [

    new Car(
        "Hyundai Creta",
        "Hyundai",
        "SUV",
        "1497 cc",
        "Petrol/Diesel",
        "₹11–20 Lakh",
        "https://images.unsplash.com/photo-1605559424843-9e4c228bf1c2?w=600"
    ),

    new Car(
        "Tata Nexon",
        "Tata",
        "SUV",
        "1199 cc",
        "Petrol/Diesel/EV",
        "₹8–15 Lakh",
        "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?w=600"
    ),

    new Car(
        "Mahindra Thar",
        "Mahindra",
        "Off-road SUV",
        "1997 cc",
        "Petrol/Diesel",
        "₹11–18 Lakh",
        "https://images.unsplash.com/photo-1519641471654-76ce0107ad1b?w=600"
    ),

    new Bike(
        "Classic 350",
        "Royal Enfield",
        "Cruiser",
        "349 cc",
        "Petrol",
        "₹2–2.5 Lakh",
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
    ),

    new Bike(
        "Yamaha R15",
        "Yamaha",
        "Sports Bike",
        "155 cc",
        "Petrol",
        "₹1.7–2 Lakh",
        "https://images.unsplash.com/photo-1558981403-c5f9899a28bc?w=600"
    ),

    new Bike(
        "TVS Jupiter",
        "TVS",
        "Scooter",
        "113 cc",
        "Petrol",
        "₹75,000–90,000",
        "https://images.unsplash.com/photo-1558981806-ec527fa84c39?w=600"
    )

];


// Display Vehicles

let vehicleContainer = document.getElementById("vehicleContainer");

vehicles.forEach(function(vehicle) {

    let card = document.createElement("div");

    card.className = "vehicle-card";

    let image = document.createElement("img");
    image.src = vehicle.image;

    let heading = document.createElement("h3");
    heading.textContent = vehicle.name;

    let brand = document.createElement("p");
    brand.textContent = "Brand: " + vehicle.brand;

    let type = document.createElement("p");
    type.textContent = "Type: " + vehicle.type;

    let engine = document.createElement("p");
    engine.textContent = "Engine: " + vehicle.cc;

    let fuel = document.createElement("p");
    fuel.textContent = "Fuel: " + vehicle.fuel;

    let price = document.createElement("p");
    price.textContent = "Price: " + vehicle.price;

    card.appendChild(image);
    card.appendChild(heading);
    card.appendChild(brand);
    card.appendChild(type);
    card.appendChild(engine);
    card.appendChild(fuel);
    card.appendChild(price);

    vehicleContainer.appendChild(card);

});
