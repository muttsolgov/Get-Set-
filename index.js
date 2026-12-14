// class Car {
//         constructor(newMarca, newModel, newColor, newYear, newSedan, newPrise){
//             this.marca = newMarca;
//             this.model = newModel;
//             this.color = newColor;
//             this.year = newYear;
//             this.type = newSedan;
//             this.prise = 1000000
//         }

//         get carInfo(){
//             return this.marca
//         }
//         set carInfo(newName){
//             this.name = newName
//         }

// }
// let car = new Car("BMW","M5","RED", 2020)
// car.carInfo = "CHANGAN"
// console.log(car.carInfo);

class Student{
    constructor(name , lastName , group, age){
        this.name = name
        this.lastName = lastName
        this.group = group
        this.age = age
    }

    // set nameInfo (newName){
    //     if(newName.length < 4){
    //         return alert("Слишком короткое имя")
    //     }
    //     this.name = newName
    // }
    set ageInfo (newAge){
        if(newAge < 15){
            return alert("Слишком короткий возраст")
        }
        this.age = newAge
    }
}
let student = new Student ("Maga" , "Magaev" , 25)
student.nameInfo = "Чан"
student.ageInfo = 25
console.log(student);
