let isAble = true;
console.log(!isAble);

let men = null;
console.log(men + 2);

let number = 22;
console.log(number + 22);
// object
let person = {
  name: "ade",
  age: 30,
  complexion: "light",
  race: "asian",
};

console.log(person);
console.log(person.age);
console.log(person.complexion);

let info = "this is" + " " + person.name;
console.log(info);

let people = [
  {
    name: "ade",
    age: 30,
    complexion: "light",
    race: "asian",
  },

  {
    name: "ade",
    age: 30,
    complexion: "light",
    race: "asian",
  },
  {
    name: "ade",
    age: 30,
    complexion: "light",
    race: "asian",
  },
];
//confirm("are you gay?🤣😂");

console.log(people.race);
alert(JSON.stringify(person));

let stringedNumbered = "22";
let numberedString = parseInt(stringedNumbered);
console.log(stringedNumbered + 22);
console.log(numberedString + 22);
prompt("happy?");
let firstNumber = prompt("enter first number");
let secondNumber = prompt("enter second number");
console.log(firstNumber + secondNumber);
alert(firstNumber + secondNumber);

const result = document.getElementById("result");
console.log(result);
let getConsent = prompt("do you want to edit result?(yes/no)");
if (getConsent === "yes") {
  getConsent = true;
}

console.log(getConsent);
result.contentEditable = getConsent;
result.textContent = parseInt(firstNumber) + parseInt(secondNumber);
