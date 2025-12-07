
type tuser_exp={
    fname:string;
    lname:string;
    contact:number;
    candriver:boolean;
    dependants:tdependants_exp;

}
type tdependants_exp={
    name:string;
    age:number;
    relation:string;
}

let user1:tuser_exp={
    fname:"John",
    lname:"Doe",
    contact:1234567890,
    candriver:true,
    dependants: {
            name:"Jane Doe",
            age:30,
            relation:"Spouse"
        },
    } 
    
console.log(user1);
console.log(user1.dependants.name);
console.log(user1.dependants.age);
let user2:tuser={
    fname:"Alice",
    lname:"Smith",
    contact:9876543210,
    candriver:false,
    dependants: {
            name:"Bob Smith",
            age:5,
            relation:"Child"
        },
    }
    console.log(user2);
    console.log(user2.dependants.name);
    console.log(user2.dependants.age);

    let user3:tuser={
    fname:"Jyoti",
    lname:"Doe",
    contact:1234567890,
    candriver:true,
    dependants: {
            name:"Jane Doe",
            age:30,
            relation:"Spouse"
        },
    } 

    let usersarr:tuser[]=[user1,user2,user3];
    console.log(usersarr);
    usersarr.forEach((user)=>{
        console.log(`User: ${user.fname} ${user.lname}, Contact: ${user.contact}, Can Drive: ${user.candriver}`);
        console.log(`Dependant: ${user.dependants.name}, Age: ${user.dependants.age}, Relation: ${user.dependants.relation}`);
    });
    let usera:Array<tuser>=[user1,user2,user3];
    console.log(usera);
    usera.forEach((user)=>{
        console.log(`User: ${user.fname} ${user.lname}, Contact: ${user.contact}, Can Drive: ${user.candriver}`);
        console.log(`Dependant: ${user.dependants.name}, Age: ${user.dependants.age}, Relation: ${user.dependants.relation}`);
    });

    type tvehicle={
        id:number;
        brand:string;
        buyer:tuser;
    }
    let vehicle1:tvehicle={
        id:1,
        brand:"Toyota",
        buyer:user1
    }
    console.log(vehicle1);
    console.log(`Vehicle ID: ${vehicle1.id}, Brand: ${vehicle1.brand}`);
    console.log(`Buyer: ${vehicle1.buyer.fname} ${vehicle1.buyer.lname}`);
    console.log(`Buyer Dependant: ${vehicle1.buyer.dependants.name}, Age: ${vehicle1.buyer.dependants.age}`);
    let vehicle2:tvehicle={
        id:2,
        brand:"Honda",
        buyer:user2
    }
    console.log(vehicle2);
    console.log(`Vehicle ID: ${vehicle2.id}, Brand: ${vehicle2.brand}`);
    console.log(`Buyer: ${vehicle2.buyer.fname} ${vehicle2.buyer.lname}`);
    console.log(`Buyer Dependant: ${vehicle2.buyer.dependants.name}, Age: ${vehicle2.buyer.dependants.age}`);

    let vehiclesarr:tvehicle[]=[vehicle1,vehicle2];
    vehiclesarr.forEach((vehicle)=>{
        console.log(`Vehicle ID: ${vehicle.id}, Brand: ${vehicle.brand}`);
        console.log(`Buyer: ${vehicle.buyer.fname} ${vehicle.buyer.lname}`);
        console.log(`Buyer Dependant: ${vehicle.buyer.dependants.name}, Age: ${vehicle.buyer.dependants.age}`);
    });
//functions 1--------
    function displayUserInfo(user:tuser):string{
        return user1.fname + " " + user.lname + ", Contact: " + user.contact + ", Can Drive: " + user.candriver ;
    }
    console.log(displayUserInfo(user1));
    console.log(displayUserInfo(user2));

//function 2--------
    function displayVehicleInfo(vehicle:tvehicle):string{
        return "Vehicle ID: " + vehicle.id + ", Brand: " + vehicle.brand + ", Buyer: " + vehicle.buyer.fname + " " + vehicle.buyer.lname;
    }
    console.log(displayVehicleInfo(vehicle1));

    //function 3--------
    function getDependantsNames(users:tuser[]):string[]{
        let names:string[]=[];
        users.forEach((user)=>{
            names.push(user.dependants.name);
        });
        return names;
    }
    console.log(getDependantsNames(usersarr));
    console.log(getDependantsNames(usera));

    //function 4--------
    function canUserDrive(user:tuser):boolean{
        return user.candriver;
    }
    console.log(canUserDrive(user1));
    console.log(canUserDrive(user2));
    console.log(canUserDrive(user3));


    //function 5--------
    function getVehicleBuyers(vehicles:Array<tvehicle>):string[]{
        let buyers:string[]=[];
        vehicles.forEach((vehicle)=>{
            buyers.push(vehicle.buyer.fname + " " + vehicle.buyer.lname);
        });
        return buyers;
    }
    console.log(getVehicleBuyers(vehiclesarr));
    console.log(getVehicleBuyers([vehicle1,vehicle2]));

function demo2():Promise<string>{
    return new Promise((resolve) => resolve('hello'));
}
demo2()
.then(res=>{console.log(res)})


    

    
