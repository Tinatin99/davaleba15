// <!-- მთავარ კონტენტზე გადასვლა
// Google Classroom
// Classroom
// BTU- Mentorship program
// Front-End Development
// 15 ლექცია
// Nino Sopoian
// •
// 20:13

// js.js
// JavaScript
// კლასის კომენტარები

// კლასზე კომენტარის დამატება…

// 15 ლექცია
// რა არის გარემო (Environment)
// https://javascript.info/browser-environment

// 1 JavaScript-ის ბირთვი (core)
// თვითონ გვაძლევს მხოლოდ ძირითად შესაძლებლობებს: ცვლადები, ფუნქციები, ობიექტები, მასივები და ა.შ.
// ყველაფერი დანარჩენი ემატება იმ გარემოდან, სადაც კოდი მუშაობს.

// თითოეულ გარემოს აქვს საკუთარი ობიექტები და ხელსაწყოები, რომლებიც მისი სპეციფიკაციის ნაწილია.

// ბრაუზერში -  window ობიექტი.
// •	გლობალური ობიექტი– თვისებები და მეთოდები ხელმისაწვდომია პირდაპირ.
// •	ბრაუზერის ფანჯარა – მოიცავს ფანჯრის სამართავ მეთოდებს.

// 2 BOM — Browser Object Model – https://www.geeksforgeeks.org/html/browser-object-model/
// ეს არის ბრაუზერის მიერ მოწოდებული ობიექტები, რომლებიც არ არიან დამოკიდებული HTML დოკუმენტზე.
// ისინი საჭიროა ბრაუზერთან და ოპერაციულ სისტემასთან ურთიერთობისთვის.
// ––––––––––––––––––––––––––––––––––––––
// 3 DOM — Document Object Model
// •	DOM წარმოადგენს HTML დოკუმენტის შინაარსს ობიექტების სახით.

// •	თითოეული HTML ტეგი → ობიექტია.
// •	ჩადგმული ტეგები ქმნიან ხის სტრუქტურას (parent → child).
// •	კომენტარებიც და ტექსტებიც → DOM-ის ობიექტებია.

// DOM-ის მეშვეობით შეგვიძლია:
// •	HTML სტრუქტურის დინამიურად შეცვლა,
// •	ელემენტების დამატება/წაშლა,
// •	სტილების მართვა,
// •  ინტერაქტიული ფუნქციების შექმნა.

// 4 DOM-თან მუშაობა იწყება document ობიექტით.
//  HTML-ის ძირითადი ელემენტებზე წვდომა შეგვიძლია პირდაპირ:
// console.log(document.documentElement); // <html>
// console.log(document.head);            // <head>
// console.log(document.body);            // <body>

////////////////////////

// const body = document.body;
// console.log(body);

// console.log(body.firstElementChild); // <h1> ან მსგავსი
// console.log(body.lastElementChild); // ბოლო HTML ელემენტი
// console.log(body.parentElement); // <html>
// console.log(body.previousElementSibling); // <html>

// ასევე –
// firstChild / lastChild → პირველი და ბოლო შვილი(ტექსტებიც ჩათვლით)
// nextElementSibling / previousElementSibling → მეზობელი ელემენტები
// ---------------------------------------------
//5  ელემენტების შერჩევა(selector - ები)

// document.getElementById('title') // ერთ ელემენტს აბრუნებს

// getElementsByClassName(className)

// document.getElementsByClassName('btn')

// getElementsByTagName(tagName)

// document.getElementsByTagName('li')

// querySelector(selector)
// console.log(document.querySelector("li.item"));

// პირველი შესაფერისი ელემენტი

// querySelectorAll(selector)

// document.querySelectorAll('li.item')
// ---------------

// getElementsBy* აბრუნებს live HTMLCollection, რომელიც ავტომატურად იცვლება, თუ DOM-ზე ოპერაციები შესრულდება.

// querySelectorAll აბრუნებს static NodeList.

// NodeList/HTMLCollection → Array:

// const nodes = document.querySelectorAll('li');
// const arr = Array.from(nodes); // ან [...nodes]
// const arr2 = [...nodes];
// console.log(arr2);

// /---------------------------------------------------
// pratqika
// // 1. წვდომა HTML ელემენტების კლასის მიხედვით
// const elemsOne = document.querySelectorAll('.lesson_list');
// console.log(elemsOne);

// // 2. წვდომა ტეგის მიხედვით
// const elemsTwo = document.querySelectorAll("li");
// console.log(elemsTwo);

// // 3. წვდომა ტეგისა და კლასის კომბინაციით
// const elemsThree = document.querySelectorAll("li.lesson_item-list");
// console.log(elemsThree);

// // 4. წვდომა პირველ დონეს დაბლა არსებული ტეგების მიხედვით
// const elemsFour = document.querySelectorAll(".lesson_list li");
// console.log(elemsFour);

// // 5. წვდომა რამდენიმე კლასით
// const elemsFive = document.querySelectorAll(".lesson_list .lesson_text");
// console.log(elemsFive);

// // 6. წვდომა ჩადგმული კლასების მიხედვით (მეორე ვარიანტი)
// const elemsSix = document.querySelectorAll(".lesson_list .lesson_text");
// console.log(elemsSix);

// // 7. წვდომა ID-ის მიხედვით
// const elemsSeven = document.querySelectorAll("#listItm");
// console.log(elemsSeven);

// // 8. წვდომა ატრიბუტით
// const elemsEight = document.querySelectorAll("[data-item]");
// console.log(elemsEight);

// // 9. წვდომა ატრიბუტით კონკრეტული მნიშვნელობით
// const elemsNine = document.querySelectorAll('[data-item="85"]');
// console.log(elemsNine);
// js.js
// ნაჩვენებია js.js -->