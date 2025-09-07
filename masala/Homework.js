//Function
//1-misol
function checkSign(num) {
    if (num > 0) {
        if (num % 2 === 0) {
            console.log(`${num} juft son`);

        } else {
            console.log(`${num} toq son`);

        }
    } else {
        console.log(`${num} manfiy son`);

    }


}
checkSign(5)
checkSign(-5)

//2-misol
function sumArray(arr) {
    return arr.reduce((sum, num) => sum + num, 0)

}
console.log(sumArray([1, 2, 3, 4]));

//3-misol
function getLength(str) {
    return str.length

}
console.log(getLength('Salom'));

//4-misol
function findMaxMin(arr) {
    return {
        max: Math.max(...arr),
        min: Math.min(...arr)
    }

}
console.log(findMaxMin([3, 7, 2, 8]));

//5-misol
class Rectangle {
    constructor(length, withd) {
        this.width = withd,
            this.length = length
    }
}
const rect = new Rectangle(5, 3)
console.log(rect);

//6-misol
class Car {
    constructor(make, model, year) {
        this.make = make,
            this.model = model,
            this.year = year
    }
}
const carBYD = new Car("ElektroCar", 'BYD', 2025)
console.log(carBYD);

//7-misol
class BankAccount {
    constructor(accountNumber, balance, ownerName) {
        this.accountNumber = accountNumber
        this.balance = balance
        this.ownerName = ownerName
    }
}
const shot = new BankAccount(12, 9999999, 'Aziz')
console.log(shot);

//8-misol
class Movie {
    constructor(title, director, replaceYear) {
        this.title = title,
            this.director = director,
            this.replaceYear = replaceYear


    }
    getMovieInfo() {
        return `${this.title}(${this.replaceYear}), directed by ${this.director} `
    }
}

const myMovie = new Movie("Inception", "Christopher Nolan", 2010);
console.log(myMovie.getMovieInfo());

//9-misol
class Library {
    constructor() {
        this.books = []
        this.addBook = function (book) {
            this.books.push(book)
        }
        this.getBooks = function () {
            return this.books
        }
    }
}
const library = new Library();
library.addBook("Book1");
console.log(library.getBooks());

//10-misol
const sumArray = (arr) => {
    return arr.reduce((sum, num) => sum + num, 0)
}
console.log(sumArray([1, 2, 3, 4, 5]));

//11-misol
const square = (a, b) => {
    return Math.pow(a, b)
}
console.log(square(2, 3));

//12-misol 
const isEven = (num) => {
    if (num % 2 === 0) {
        return `${num} soni juft`
    } else {
        return `${num} soni toq`
    }
}
console.log(isEven(21));

//13-misol
const arrayToObject = (arr) => {
    return arr.reduce((obj, item, index) => ({ ...obj, [item]: index }), {})
}
console.log(arrayToObject(['a', 'b', 'c']));

//14-misol
const squareArray = function (arr) {
    return arr.map(num => num * num)

}

console.log(squareArray([1, 2, 3, 4, 5]));


//15-misol
const countElements = (arr) => {
    if (arr.length === 0) return 0
    return 1 + countElements(arr.slice(1))
}
console.log(countElements([1, 2, 3, 4, 5, 6]));

//16-misol
const reverseString = (str) => {
    if (str.length <= 1) return str
    return str[str.length - 1] + reverseString(str.slice(0, -1))
}
console.log(reverseString('Ali'));

//17-misol
const findMaxValueAndIndex = (arr, index = 0, max = arr[0], maxIndex = 0) => {
    if (!arr.length) return null;
    if (index >= arr.length) return { max, maxIndex };

    if (arr[index] > max) {
        max = arr[index];
        maxIndex = index;
    }

    return findMaxValueAndIndex(arr, index + 1, max, maxIndex);
};

//18-misol
const addValue = (() => {
    let values = []
    return (newValues) => {
        values.push(newValues)
        return values
    }
})()
console.log(addValue(5));
console.log(addValue(10));
console.log(addValue(3));

//19-misol
function greet() {
    return function (name) {
        return `Salom, ${name}`
    }

}

console.log(greet()('Ali'));

//20-misol
function operation() {
    return {
        add: (a, b) => a + b,
        subtract: (a, b) => a - b,
        multiply: (a, b) => a * b,
        divide: (a, b) => (b !== 0 ? a / b : 'Nolga bolish mumkin emas.')
    }
}
const calc = operation();

console.log(calc.add(5, 3));
console.log(calc.subtract(5, 3));
console.log(calc.multiply(5, 3));
console.log(calc.divide(6, 2));

//21-misol
function printEvenNumbers(n = 0) {
    if (n > 100) return
    if (n % 2 === 0) console.log(n);
    printEvenNumbers(n + 1)
}
printEvenNumbers()

//22-misol
function average(a, b, c) {
    return (a + b + c) / 3
}

console.log(average(1, 2, 3));

//23-misol
const cars = ["tiko", "tahoe", "jentra"];
const result = cars.join(' - ')

console.log(result);

//24-misol
function mergeArrays(arr1, arr2, arr3, arr4) {
    return arr1.concat(arr2, arr3, arr4)
}
console.log(mergeArrays([1, 2, 3, 4], [0], [4, 3, 2, 1], [0, 0, 0]));

//25-misol
const sliceArray = (arr, start, end) => arr.slice(start, end);

const myArray = [1, 2, 3, 4, 5];
console.log(sliceArray(myArray, 1, 4));

//Promise
//1-misol
const promise1 = new Promise((resolve) => {
    resolve("Hamma narsa yaxshi!")
})
    .then
    ((message) => { console.log(message); }
    )

//2-misol
const promise2 = new Promise((resolve, reject) => {
    reject("Xatolik yuz berdi!")
})
    .catch
    ((err) => {
        console.log(err);

    })

//3-misol
function calculate(a, b) {
    return new Promise((resolve, reject) => {
        const result = a + b
        if (result > 0) {
            resolve(`Natija: ${result}`)
        } else {
            reject('Xatolik yuz berdi.')
        }
    })
}
calculate(7, 3)
    .then((message) => {
        console.log(message);
    })
    .catch((err) => {
        console.log(err);

    })
calculate(-7, 3)
    .then((message) => {
        console.log(message);
    })
    .catch((err) => {
        console.log(err);

    })

//4-misol
let userPassword=123456
function login(password) {
    return new Promise((res,rej)=>{
        if (password===userPassword) {
            res('Saytga hush kelibsiz!')
        } else {
            rej('Login yoki password xato!')
        }
    })
    
}
login(256987)
.then((message)=>{
    console.log(message);
})
.catch((err)=>{
    console.log(err);
    
})
login(123456)
.then((message)=>{
    console.log(message);
})
.catch((err)=>{
    console.log(err);
    
})

//5-misol
function checkNum() {
    return new Promise((resolve,reject)=>{
        let isSuccess=Math.random()>0.5
        if (isSuccess) {
            resolve('Son katta')
        } else {
            reject('Son kichik')
        }
    })
}
checkNum()
.then((message)=>{
    console.log(message);
})
.catch((err)=>{
    console.log(err);
    
})
