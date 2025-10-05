// მთავარ კონტენტზე გადასვლა
// Google Classroom
// Classroom
// BTU- Mentorship program
// Front-End Development
// 15 ლექცია
// Nino Sopoian
// •
// 29 სექ (რედაქტირების დრო: Გუშინ)

// js.js
// JavaScript

// script.js
// JavaScript
// კლასის კომენტარები

// კლასზე კომენტარის დამატება…

// 1.	პროექტის მომზადება – html გვერდის შექმნა,

// 2.	JavaScript-ის ჩასმა ვებგვერდში

// 3.	სად უნდა მოვათავსოთ <script> ტეგი
// •	გვერდის შიგთავსი (ტექსტი, სურათები) პირველად იტვირთება და მომხმარებელი სწრაფად ხედავს მას.
// •	JavaScript-ის მძიმე კოდი იტვირთება და სრულდება ბოლოს, შეუმჩნევლად.

// ________________________________________
// პრაქტიკა: <h1>-ის არჩევა და შეცვლა
// ________________________________________
// ელემენტის სტილის შეცვლა style.color  –ს საშუალებით

// ________________________________________
// ღილაკების და checkbox-ების მართვა querySelector-ით:

// შეგვიძლია მასზე click() მეთოდის გამოძახება:
// document.querySelector("input").click();

// 6.	ობიექტები, თვისებები (Properties) და მეთოდები (Methods)
// DOM ელემენტები ობიექტებია, რომლებსაც აქვთ:
// Properties — აღწერენ ობიექტის მდგომარეობას.
// Methods — რასაც ობიექტი აკეთებს.

// მაგალითად, თუ გვყავს car ობიექტი:
// Properties: color, numberOfSeats, numberOfDoors.
// car.color // აბრუნებს მანქანის ფერს
// car.numberOfDoors = 0 // ცვლის მანქანის კარების რაოდენობას
// Methods: drive(), brake(), park().
// car.drive() // მანქანა იწყებს მოძრაობას
// მეთოდები ყოველთვის იხსნება მრგვალი ფრჩხილებით (), ხოლო Properties — არა.
// ________________________________________
// 7.	DOM-ში მაგალითები
// ღილაკისთვის Properties შეიძლება იყოს:
// innerHTML,
// style,
// firstChild.
// მაგალითად:
// button.innerHTML = "Click Me!";
// მეთოდები:
// click(),
// appendChild(),
// setAttribute().
// მაგალითად:
// button.setAttribute("disabled", true);

// 8.	პრაქტიკული დავალება
// კონსოლიდან შეცვალეთ მესამე <li> ელემენტის ტექსტი "Third"-დან თქვენს სახელზე HTML ფაილის შეცვლის გარეშე.

// 9	getElementsByTagName()
// •	ეძებს ყველა ელემენტს კონკრეტული tag name-ის მიხედვით.
// •	მაგალითად, თუ გვაქვს 3 <li> ელემენტი:
// document.getElementsByTagName("li")
// •	 ვიღებთ (array-like object) ყველა ელემენტისგან.
// •	თუ გვსურს კონკრეტული ელემენტი, უნდა გამოვიყენოთ ინდექსი:
// document.getElementsByTagName("li")[2].style.color = "green";
// •	.length თვისებით შეგვიძლია გავიგოთ რამდენი ელემენტია:
// document.getElementsByTagName("li").length // 3
// ________________________________________
// 9.	getElementsByClassName()
// •	ელემენტების შერჩევა class name-ის მიხედვით.
// •	მაგალითად, button-ს აქვს class btn:
// document.getElementsByClassName("btn")[0].style.backgroundColor = "blue";
// •	იგულისხმება, რომ ყოველთვის დაბრუნდება array-like, ამიტომაც უნდა მიუთითოთ [0], თუ მხოლოდ ერთი ელემენტია.
// ________________________________________
// 10.	 getElementById()
// •	ელემენტის შერჩევა ID-ს მიხედვით.
// •	ID უნდა იყოს უნიკალური გვერდზე.
// •	მაგალითად:
// document.getElementById("title").innerHTML = "Good Bye";
// ________________________________________
// 11.	querySelector()
// •	საშუალებას გაძლევთ შერჩიოთ ელემენტი selector-ის გამოყენებით (CSS-ის მსგავსად).
// •	შეიძლება შერჩეული იყოს ელემენტი, კლასი ან ID:
// document.querySelector("h1")
// document.querySelector("#title")
// document.querySelector(".btn")
// •	ასევე შეგიძლიათ იერარქიულად / კომპლექსური selectors გამოიყენოთ:
// document.querySelector("ul li a")
// •	ყოველთვის მხოლოდ პირველი შესაფერისი ელემენტი იღება.
// ________________________________________
// 12.	querySelectorAll()
// •	ყველა შესაბამისი ელემენტი array-like object-ში გამოაქვს:
// document.querySelectorAll("li.item")[2].style.color = "green";

// davaleba
// შეცვალოთ Google link-ის ტექსტის ფერი წითლად.

// CSS სტილის დინამიური შეცვლა JavaScript-ით

// ყველა CSS თვისება შეგვიძლია შევცვალოთ ასე JavaScript-ით, მაგრამ სახელები ოდნავ განსხვავდება.
// ________________________________________
// Camel Case
// •	JavaScript-ში მეთოდები და თვისებები ხშირად არიან camelCase ფორმატში:

// o	მაგალითად: querySelector, fontSize, backgroundColor
// •	CSS-ში:
// font-size: 16px;
// background-color: yellow;
// •	JavaScript-ში:
// element.style.fontSize = "16px";
// element.style.backgroundColor = "yellow";
// ________________________________________
// Value ყოველთვის სტრინგი უნდა იყოს
// •	CSS-ში შეგვიძლია პირდაპირ დავწეროთ:
// padding: 7%;
// •	JavaScript-ში:
// element.style.padding = "7%";
// •	არ აქვს მნიშვნელობა რიცხვია თუ სიტყვა — ყოველთვის სტრინგად.
// ________________________________________
// მაგალითი
// •	CSS-ში:
// button {
//   background-color: yellow;
// }
// •	JavaScript-ში:
// document.querySelector("button").style.backgroundColor = "yellow";
// https://www.w3schools.com/jsref/dom_obj_style.asp

// classList – საუკეთესო პრაქტიკა
// •	ყველა DOM ელემენტს აქვს classList თვისება.
// •	ამით შეგვიძლია გავაკონტროლოთ CSS კლასები JavaScript-ით:

// document.querySelector("button").classList.add("invisible");
//CSS-ში მაგალითად:
// .invisible {
//   visibility: hidden;
// }

// კლასის წაშლა
// document.querySelector("button").classList.remove("invisible");

// კლასის გადართვა (toggle)
// document.querySelector("button").classList.toggle("invisible");
// •	თუ კლასი უკვე არსებობს → წაშლის.
// •	თუ კლასი არ არსებობს → დაამატებს.
// ________________________________________
// Separation of Concerns (განყოფილების დაცვა)
// •	სტილი → CSS-ში
// •	ქცევა (behavior) → JavaScript-ში
// •	ასე უფრო მარტივია დებაგინგი და კოდის მოვლა.
// ________________________________________
// გამოცდა (Challenge)
// 1.	შექმენით CSS-ში კლასი huge:
// .huge {
//   font-size: 10rem;
//   color: red;
//   font-weight: bold;
// }
// 2.	JavaScript-ით დაამატეთ ეს კლასი <h1>-ს:
// document.querySelector("h1").classList.add("huge");
// • ტექსტის შეცვლა
// innerHTML  იძლევა ელემენტის ტეგებს შორის არსებულ HTML-ს.
//  innerHTML-ით შეგვიძლია HTML კოდის დინამიური დამატებაც.

// document.querySelector("h1").innerHTML = "<em>Good Bye</em>";
//  textContent იძლევა მხოლოდ ტექსტს, HTML ტეგების გარეშე.
// ________________________________________

// გახსოვდეს: როცა ასეთი კოდი წერია, HTML-ის კოდი უნდა იყოს quotation marks–ში, რადგან მნიშვნელობა უნდა იყოს სტრინგი,
// ასევე, რომ innerHTML ან სტილის ცვლილება გავაკეთოთ, მნიშვნელობა ყოველთვის სტრინგის სახით უნდა იყოს მითითებული.
// _________________________________________________
// ლინკის ნახვა
// document.querySelector("a").getAttribute("href")

// ________________________________________
// ატრიბუტის შეცვლა  setAttribute
// document.querySelector("a").setAttribute("href", "https://www.bing.com")
// •	პირველი პარამეტრი არის ის ატრიბუტი, რომელსაც ვცვლით (href)
// •	მეორე პარამეტრი არის ახალი მნიშვნელობა (https://www.bing.com)
// ________________________________________

// script.js
// ნაჩვენებია script.js