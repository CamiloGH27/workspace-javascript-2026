const foodDatabase = [
{ name: "Apple (1 medium)", cal: 95 },
{ name: "Banana (1 medium)", cal: 105 },
{ name: "Orange (1 medium)", cal: 62 },
{ name: "Grapes (1 cup)", cal: 104 },
{ name: "Strawberries (1 cup)", cal: 49 },
{ name: "Broccoli (1 cup)", cal: 55 }];

let food = {name:"Chicken", cal:150 };
foodDatabase.push(food);
console.log(food.name);
console.log(foodDatabase);


//foodDatabase.forEach(food => console.log(food));
for(let i  in foodDatabase){
    let name = foodDatabase[i].name; //object
    let cal = foodDatabase[i].cal;
   if (cal < 100){
     console.log("index "+ i + " name:" + name + " cal:"+ cal);
   }
}



// hotel resevation problems - storing reservations

let reservationList = [];

function saveReservations() {
    let reservation = {
        name : document.querySelector('#guestname').value,
        checkin:  document.getElementById('checkin').value ,
        roomtype: document.getElementById('room').value 
    };
   
        reservationList.push(reservation);
        console.log("We get a reservation -- "+ reservation);
        console.log(reservationList);
        
}
//event
const sE = document.querySelector('#submit');
sE.addEventListener('click',saveReservations)

//implement list reservations 
function displayR(){
     let result = "";
     result += "<table>"
     for(let i  in reservationList){
    let name = reservationList[0].name;
    let roomtype = reservationList[0].roomtype
    result += <tr><td>" +name+ " </td><td>" +  roomtype + "</td></tr>
    result += "</table>"
     }
    document.querySelector('#acompletlist').innerHTML = result
                

}

