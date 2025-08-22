let user = {
  name: "Nurislam",
  age: 15
};

let input = prompt("Введите name или age");

if (input === "name") {
  alert(user.name);
} else if (input === "age") {
  alert(user.age);
} else {
  alert("Такого свойства нет");
}
