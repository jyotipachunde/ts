var user1 = {
    fname: "John",
    lname: "Doe",
    contact: 1234567890,
    candriver: true,
    dependants: {
        name: "Jane Doe",
        age: 30,
        relation: "Spouse"
    },
};
console.log(user1);
console.log(user1.dependants.name);
console.log(user1.dependants.age);
var user2 = {
    fname: "Alice",
    lname: "Smith",
    contact: 9876543210,
    candriver: false,
    dependants: {
        name: "Bob Smith",
        age: 5,
        relation: "Child"
    },
};
console.log(user2);
console.log(user2.dependants.name);
console.log(user2.dependants.age);
var user3 = {
    fname: "Jyoti",
    lname: "Doe",
    contact: 1234567890,
    candriver: true,
    dependants: {
        name: "Jane Doe",
        age: 30,
        relation: "Spouse"
    },
};
var usersarr = [user1, user2, user3];
console.log(usersarr);
usersarr.forEach(function (user) {
    console.log("User: ".concat(user.fname, " ").concat(user.lname, ", Contact: ").concat(user.contact, ", Can Drive: ").concat(user.candriver));
    console.log("Dependant: ".concat(user.dependants.name, ", Age: ").concat(user.dependants.age, ", Relation: ").concat(user.dependants.relation));
});
var usera = [user1, user2, user3];
console.log(usera);
usera.forEach(function (user) {
    console.log("User: ".concat(user.fname, " ").concat(user.lname, ", Contact: ").concat(user.contact, ", Can Drive: ").concat(user.candriver));
    console.log("Dependant: ".concat(user.dependants.name, ", Age: ").concat(user.dependants.age, ", Relation: ").concat(user.dependants.relation));
});
var vehicle1 = {
    id: 1,
    brand: "Toyota",
    buyer: user1
};
console.log(vehicle1);
console.log("Vehicle ID: ".concat(vehicle1.id, ", Brand: ").concat(vehicle1.brand));
console.log("Buyer: ".concat(vehicle1.buyer.fname, " ").concat(vehicle1.buyer.lname));
console.log("Buyer Dependant: ".concat(vehicle1.buyer.dependants.name, ", Age: ").concat(vehicle1.buyer.dependants.age));
var vehicle2 = {
    id: 2,
    brand: "Honda",
    buyer: user2
};
console.log(vehicle2);
console.log("Vehicle ID: ".concat(vehicle2.id, ", Brand: ").concat(vehicle2.brand));
console.log("Buyer: ".concat(vehicle2.buyer.fname, " ").concat(vehicle2.buyer.lname));
console.log("Buyer Dependant: ".concat(vehicle2.buyer.dependants.name, ", Age: ").concat(vehicle2.buyer.dependants.age));
var vehiclesarr = [vehicle1, vehicle2];
vehiclesarr.forEach(function (vehicle) {
    console.log("Vehicle ID: ".concat(vehicle.id, ", Brand: ").concat(vehicle.brand));
    console.log("Buyer: ".concat(vehicle.buyer.fname, " ").concat(vehicle.buyer.lname));
    console.log("Buyer Dependant: ".concat(vehicle.buyer.dependants.name, ", Age: ").concat(vehicle.buyer.dependants.age));
});
//functions 1--------
function displayUserInfo(user) {
    return user1.fname + " " + user.lname + ", Contact: " + user.contact + ", Can Drive: " + user.candriver;
}
console.log(displayUserInfo(user1));
console.log(displayUserInfo(user2));
//function 2--------
function displayVehicleInfo(vehicle) {
    return "Vehicle ID: " + vehicle.id + ", Brand: " + vehicle.brand + ", Buyer: " + vehicle.buyer.fname + " " + vehicle.buyer.lname;
}
console.log(displayVehicleInfo(vehicle1));
//function 3--------
function getDependantsNames(users) {
    var names = [];
    users.forEach(function (user) {
        names.push(user.dependants.name);
    });
    return names;
}
console.log(getDependantsNames(usersarr));
console.log(getDependantsNames(usera));
//function 4--------
function canUserDrive(user) {
    return user.candriver;
}
console.log(canUserDrive(user1));
console.log(canUserDrive(user2));
console.log(canUserDrive(user3));
//function 5--------
function getVehicleBuyers(vehicles) {
    var buyers = [];
    vehicles.forEach(function (vehicle) {
        buyers.push(vehicle.buyer.fname + " " + vehicle.buyer.lname);
    });
    return buyers;
}
console.log(getVehicleBuyers(vehiclesarr));
console.log(getVehicleBuyers([vehicle1, vehicle2]));
function demo() {
    return Promise.resolve('hello');
}
demo()
    .then(function (res) { console.log(res); });
