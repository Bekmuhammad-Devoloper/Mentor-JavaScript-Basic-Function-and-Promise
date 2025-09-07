//Declaration Function
//1-misol
function sum(a, b) {
    return a + b

}
const a = 5//+prompt('a ozgaruvchusi uchun ixtiyoriy qiymat kiriting?')
const b = 7//+prompt('b ozgaruvchusi uchun ixtiyoriy qiymat kiriting?')
console.log('Natija:', sum(a, b));

//2-misol
function toUpperCase(str) {
    return str.toUpperCase()

}
const str = 'salom dunyo'//prompt('Ixtiyoriy sozizngizni kiriting!')
console.log('Natija:', toUpperCase(str));

//3-misol
function fibonacci(n) {
    if (n === 0) return 0;
    if (n === 1) return 1;
    return fibonacci(n - 1) + fibonacci(n - 2);
}
const n = 6//+prompt("Nechta fibonacci sonini bilmoqchisiz?")

console.log(`Fibonaccining dastlabki ${n}-soni:`, fibonacci(n));

fibonacci(n)
// fibonacci(6)
// → fibonacci(5) + fibonacci(4)
// → (fibonacci(4) + fibonacci(3)) + (fibonacci(3) + fibonacci(2))
// → ((fibonacci(3) + fibonacci(2)) + (fibonacci(2) + fibonacci(1))) + ....

//4-misol
function square(num) {
    return num * num
}
const num = 5//+prompt("Ixtiyoriy sonni kiting")
console.log(`${num}*${num}=`, square(num));

//5-misol
function average(x, y) {
    return (x + y) / 2
}
const x = 3//+prompt("x ga qiymat bering")
const y = 7//+prompt("y ga qiymat bering")

console.log(`${x} va ${y} sonlari \norta arifmetigi:`, average(x, y));

//Constructor Function
//1-misol
class Person {
    constructor(name, age) {
        this.name = name;
        this.age = age;
    }
}
const person1 = new Person("Bekmuhammad", 18);
const person2 = new Person("Laylo", 22);

console.log(person1);
console.log(person2);

//2-misol
class Student {
    constructor(name, age, major) {
        this.name = name
        this.age = age
        this.major = major
    }
}

const student1 = new Student("Bekmuhammad", 18, "Software Engineering");
const student2 = new Student("Laylo", 20, "Mathematics");

console.log(student1);
console.log(student2);

//3-misol
class Books {
    constructor(title, author, year) {
        this.title = title,
            this.author = author,
            this.year = year
    }
}

const book1 = new Books("JavaScript", "Brandin Eich", 1995)
console.log(book1);

//4-misol
class Empolye {
    constructor(name, position, salary) {
        this.name = name,
            this.position = position,
            this.salary = salary

        this.newSalary = function (persentage) {
            if (typeof persentage === 'number' && persentage > 0) {
                this.salary = this.salary * (1 + persentage / 100)
                console.log(`${this.name} ni yangi maoshi ${this.salary}`);

            } else {
                console.log('Iltimos foiz qiymatini togri kiriting!');

            }

        }
    }
}

const dev = new Empolye('Bekmuhammad', 'Devoloper & Mentor', 2500)

console.log(dev);
dev.newSalary(25)
console.log(dev);

//5-misol
class Circle {
    constructor(radius) {
        this.radius = radius

    }
    getArea() {
        if (typeof this.radius === 'number' && this.radius > 0) {
            const surface = this.radius * this.radius * Math.PI
            console.log(`Aylanani yuzasi ${surface.toFixed(2)}`);
            return surface
        } else {
            console.log(`Aylana radiusini sonda kiriting!`);
            return null;

        }

    }
}

const circle1 = new Circle(5)
console.log(circle1);
circle1.getArea();

//Arrow Function
//1-misol
const double = (num) => num * 2
console.log(double(8));

//2-misol
const add = (a, b) => a + b
console.log(add(5, 5));

//3-misol
const toLowercaseStr = (str) => str.toLowerCase()
console.log(toLowercaseStr('JavaScript'));

//4-misol
const fibonacci0 = (num) => {
    if (num === 0) return 0
    if (num === 1) return 1
    return fibonacci0(num - 1) + fibonacci0(num - 2)

}

console.log(fibonacci0(5));

//5-misol
const proccesObj = (obj) => {
    const result = {}
    for (let key in obj) {
        if (typeof obj[key] === 'number') {
            result[key] = obj[key] ** 2

        } else {
            result[key] = obj[key];
        }
    }
    return result
}

const myObj = { a: 2, b: 4, c: 'hello', d: 5 };
console.log(proccesObj(myObj));

//Expression Function
//1-misol
const kub = function (son) {
    return son ** 3

}

console.log(kub(2));
console.log(kub(3));

//2-misol
const sumArray = function (arr) {
    let sum = 0
    for (let i = 0; i < arr.length; i++) {
        sum += arr[i]
    }
    return sum

}
console.log(sumArray([10, -2, 7]));

//3-misol
const triple = function (son) {
    return son * 3
}
console.log(triple(5));

//4-misol
const stringLength = (str) => {
    return str.length
}
console.log(stringLength('Salom Dunyo'));

//5-misol
const capitalizeFirstLetter = (str) => {
    if (!str) return '';
    return str[0].toUpperCase() + str.slice(1)
}
console.log(capitalizeFirstLetter('salom dunyo'));

//Method Function
//1-misol
Array.prototype.removeElement = function (element) {
    const index = this.indexOf(element)
    if (index !== -1) {
        this.splice(index, 1)
    }
    return this
}
const fruits = ["olma", "banan", "olcha"];
fruits.removeElement("banan");
console.log(fruits);

//2-misol
Array.prototype.toUpperCaseArray = function () {
    return this.map(item => typeof item === 'string' ? item.toUpperCase() : item)
}
const fruits0 = ["olma", "banan", "olcha"];
const toUpperCaseARR = fruits0.toUpperCaseArray();
console.log(toUpperCaseARR);


//3-misol
Array.prototype.reverseArray = function () {
    return [...this].reverse()

}
const fruits1 = ["olma", "banan", "olcha"];
const reverseARR = fruits1.reverseArray();
console.log(reverseARR);

//4-misol
Array.prototype.isPalindrome = function () {
    const cleaned = this.toLowerCase().replace(/[\W_]/g, '')
    return cleaned = cleaned.split('').reverse().join('')

}
console.log("anna".isPalindrome());
console.log("Salom".isPalindrome());






//5-misol
Array.prototype.arrayToObject = function () {
    const obj = {}
    this.forEach(item => {
        if (typeof item === 'string') {
            obj[item] = item.length

        }
    })
    return obj
}
const fruits2 = ["olma", "banan", "olcha"];
const arrToObj = fruits2.arrayToObject();
console.log(arrToObj);


//Recursion Function
//1-misol
function factorial(n) {
    if (n === 0 || n === 1) {
        return 1
    }
    return n * factorial(n - 1)
}

console.log(factorial(3));

//2-misol
function reverseNumber(n, result = "") {
    if (n === 0) return result
    let arc = n % 10
    return reverseNumber(Math.floor(n / 10), result + arc)
}
console.log(reverseNumber(571));

//3-misol
function sumArray(arr) {
    if (arr.length === 0) return 0
    return arr[0] + sumArray(arr.slice(1))

}
console.log(sumArray([1, 2, 3, 4, 5]));

//4-misol
function power(base, exponent) {
    if (exponent === 0) return 1
    return base * power(base, exponent - 1)
}
console.log(power(5, 2));

//5-misol
function findSmallestEven(arr) {
    if (arr.length === 0) return min
    let num = arr[index]
    if (num % 2 === 0) {
        if (min === null || num < min) {
            min = num
        }

    }
    return findSmallestEven(arr, index + 1, min)
}

console.log(findSmallestEven([7, 3, 9, 8, 2, 5]));


//Clousure Function
//1-misol
function counter() {
    let count = 0
    return function () {
        count++
        return count

    }

}
const myCounter = counter();
console.log(myCounter());
console.log(myCounter());
console.log(myCounter());
console.log(myCounter());
console.log(myCounter());
console.log(myCounter());

//2-misol
function multiply(a) {
    let b = 1
    return function () {
        b *= a
        return b

    }

}
const mulBy2=multiply(2)
console.log(mulBy2()); 

//3-misol
function secret(value) {
    return function () {
        return value
        
    }
    
}
const getSecret=secret('1a4s5s6d5dw6')
console.log(getSecret());

//4-misol
function lastResult () {
    let result =null
    return function (newResult) {
        if (newResult!==undefined) {
            result=newResult
        }
        return result
        
    }
    
}

const resultSaver = lastResult();
console.log(resultSaver());          
console.log(resultSaver(42));        
console.log(resultSaver());          
console.log(resultSaver(100));       
console.log(resultSaver());

//5-misol
function sendMessage() {
    let message=null
    return function (newMessage) {
        if (message===null&&newMessage) {
            message=newMessage
            
        }
        return message
        
    }
    
}
const messenger = sendMessage();
console.log(messenger("Salom!")); 
console.log(messenger("Yangi xabar")); 
console.log(messenger()); 
