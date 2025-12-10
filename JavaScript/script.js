"use strict"
// function calculateS(value) {
//     let r = value;
//     let s = 3.14 * r ** 2;

//     return s;
// }


// function html(tag, id , text) {
//     const element = document.createElement(tag);
//     element.id = id;
//     element.innerText = text;
//     return element;
// }

// const h1Element = html("h1", "header1", "prosto text")
// // console.log(h1Element);
// document.body.append(h1Element)




// function sayhello (x) {
//     console.log(x);
//     let timeID = setTimeout(sayhello, 2000, ++x);

//     if (x === 5) {
//         clearTimeout(timeID);
//     }
// }






// let phoneInfo = {
//     price: 13000,
//     weight: 300,
//     elitePhone: {
//         newPrice: 5300,
//         model: "iphone",
//     },
//     "height width": " 15 * 8"
// }

// for (let key in phoneInfo) {
//     console.log(key);
// }

// // if (phoneInfo.price) {
// //     console.log(phoneInfo.price);
// // }

// // console.log(phoneInfo ?. elitePhone ?.model);

// // if ("price" in phoneInfo) {
// //     console.log(phoneInfo.price);
// // }




// let info = phoneInfo;
// info.price = 2;

// let info2 = Object.assign({}, phoneInfo)
// info2.price = 1;

// // console.log(phoneInfo);
// // console.log(info);
// // console.log(info2);

// let arr = [2, 2, 5, 5];
// console.log(arr);




document.documentElement.clientHeight


innerWidth;
// MANAGE SCRLOLL
// 1 use to move on for a few coordinates
window.scrollBy

// 2 apply to move for some particular coordinates
window.scrollTo({
    top: 3,
    left: 3,
    behavior:'instant'
})



// 3 scrollIntoView
