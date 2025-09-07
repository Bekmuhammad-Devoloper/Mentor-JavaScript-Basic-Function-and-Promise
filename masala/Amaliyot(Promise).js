//Promise
//1-misol
const promise1 = new Promise((resolve) => {
    resolve("Salom dunyo!")
})

promise1.then((message) => {
    console.log(message);

})

//2-misol
const promise2 = new Promise((resolve, reject) => {
    reject("Xatolik yuz berdi!")
})
promise2.catch((error) => {
    console.log(error);

})

//3-misol
function calculateNumber(number) {
    return new Promise((resolve, reject) => {
        if (number > 0) {
            resolve(number * 2)
        } else {
            reject("Xato: Son musbat bolishi kerak!")

        }
    })

}

//resolve uchun
calculateNumber(10)
    .then((result) => {
        console.log('Natija: ', result);

    })
    .catch((error) => {
        console.log(error);

    })
//reject uchun
calculateNumber(-5)
    .then((result) => {
        console.log("Natija: ", result);

    })
    .catch((error) => {
        console.log(error);

    })

//4-misol
function getDates() {
    return new Promise((resolve, reject) => {
        try {
            const today = new Date()
            const yesterday = new Date(today)
            yesterday.setDate(today.getDate() - 1)
            resolve({
                today: today.toDateString(),
                yesterday: yesterday.toDateString()
            })
        } catch (error) {
            reject("Xato: Sana hisoblashda xatolik!");
        }
    })

}
getDates()
    .then((resolve) => {
        console.log('Bugun: ', resolve.today);
        console.log('Kecha: ', resolve.yesterday);

    })
    .catch((error) => {
        console.log(error);

    })

//5-misol
function uploadFile() {
    return new Promise((resolve, reject) => {
        const isSuccess = Math.random() > 0.5
        if (isSuccess) {
            resolve('Fayl yuklandi')

        } else {
            reject('Xatolik yuz berdi!')


        }
    })

}
uploadFile()
    .then((resolve) => {
        console.log(resolve);

    })
    .catch((error) => {
        console.log(error);

    })

//6-misol
function findCustomer() {
    return new Promise((resolve, reject) => {
        const isSuccess = Math.random() > 0.5
        if (isSuccess) {
            resolve("Mijoz topildi!")
        } else {
            reject("Mijoz topilmadi")
        }
    })
}
findCustomer()
    .then((res) => {
        console.log(res);

    })
    .catch((err) => {
        console.log(err);

    })

//7-misol
function checkBirthday(birthday) {
    return new Promise((resolve, reject) => {
        const today = new Date()
        const birthDate = new Date(birthday)
        if (
            today.getDate() === birthDate.getDate() &&
            today.getMonth() === birthDate.getMonth()
        ) {
            resolve("Tugulgan kuningiz muborak bolsin!")

        } else {
            reject("Bugun sizning tug'ilgan kuningiz emas.");
        }
    })

}
checkBirthday("2025-07-26")
    .then((message) => {
        console.log(message);
    })
    .catch((error) => {
        console.log(error);
    });

//8-misol
function checkInternet() {
    return new Promise((res, rej) => {
        const isConnected = Math.random() > 0.5
        if (isConnected) {
            res("Internetga ulangan.")
        } else {
            rej("Internetga ulanishda xatolik!")
        }
    })

}
checkInternet()
    .then((res) => {
        console.log(res);

    })
    .catch((err) => {
        console.log(err);

    })

//9-misol
function saveDate() {
    return new Promise((res, rej) => {
        const isSaved = Math.random() > 0.5
        if (isSaved) {
            res('Malumot saqlandi')
        } else {
            rej("Malumotlarni saqlashda xatolik")
        }
    })

}

saveDate()
    .then((message) => {
        console.log(message);

    })
    .catch((err) => {
        console.log(err);

    })

//10-misol
function checkSensor() {
    return new Promise((res, rej) => {
     const ischecked=Math.random()>0.5
     if (ischecked) {
        res("Sensor ishlayapti")
     } else {
        rej('Sensor ishlamayapti')
     }
    })

}
checkSensor()
.then((message)=>{
    console.log(message);
    
})
.catch((err)=>{
    console.log(err);
    
})