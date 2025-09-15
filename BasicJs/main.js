
let a=1;
console.log(a);

let firstName = "Devika";
let age = 18;
let isMarried = true;
console.log("this persons name is " + firstName + " and their age is " + age);

if(isMarried === true){
    console.log(firstName + " is married");
   
}
else{
    console.log(firstName+ " is not married");
}


for (let i=0; i<=6; i++){
    console.log(i);
}

// let person1 = "Devika";
// let person2 = "Ronit";

// let age1 = 23;
// let age2 = 29;

// let gender1 = "female";
// let gender2 = "male";

// const personArray =["devika", "Ronit"];
// const genderArray = ["female","male"];
const allUser =[{
    firstName: "devika",
    gender: "Female"
},{
    firstName: "ronit",
    gender: "male"
}

]


for(let i=0;i<allUser.length; i++){
    if(allUser[i]["gender"] == "Female"){
        console.log(allUser[i]["firstName"]);
    }
}








// console.log(personArray);

// const ages = [21,22,23,24,25,26];

// for (let i=0; i< allUser; i++){
//     if(ages[i] % 2 == 0){
//         console.log(ages[i]);
//     }
// }

// for(let i=0; i<allUser.length; i++){
//     if(genderArray[i] == "male"){
//         console.log(allUser[i]);
//     }
// }
