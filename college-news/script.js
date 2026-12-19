/* ---------- 1. Data for the "Read News" page ---------- */
var allNews = {
    1: { title: "Tech Fest Techno Vision 2027 Registrations Open", date: "18 Dec 2026", category: "Event", dept: "Student Affairs",
         text: "Registrations are open for Techno Vision 2027, to be held from 20 to 22 January 2027. Students can join coding, robotics and design contests. Register at the Student Affairs office." },
    2: { title: "Winter Semester Date Sheet Released", date: "15 Dec 2026", category: "Academic", dept: "Examination Cell",
         text: "The Examination Cell has released the date sheet for the winter semester. Exams begin on 5 January 2027. Students should check their subject dates carefully." },
    3: { title: "Library Timings Extended During Exams", date: "12 Dec 2026", category: "Administrative", dept: "Library",
         text: "The library will remain open until 10 PM during the exam season. Students must carry their ID cards." },
    4: { title: "Placement Drive by IT Companies", date: "10 Dec 2026", category: "Placement", dept: "Training and Placement Cell",
         text: "Several IT companies will visit the campus next month. Final year students should submit their resumes to the Placement Cell." },
    5: { title: "Orientation Programme for New Students", date: "20 Nov 2026", category: "Event", dept: "Student Affairs",
         text: "A welcome programme was held for first year students to introduce them to the campus, teachers and clubs." },
    6: { title: "Mid-Semester Results Declared", date: "30 Oct 2026", category: "Academic", dept: "Examination Cell",
         text: "Mid-semester marks are now available on the student portal." },
    7: { title: "Hostel Allotment Notice", date: "15 Sep 2026", category: "Administrative", dept: "Hostel Office",
         text: "Room allotment lists have been displayed outside the Hostel Office." }
};

/* Reads the number after "?id=" in the address bar and shows that news item */
function showNews() {
    var params = new URLSearchParams(window.location.search);
    var id = params.get("id");
    var item = allNews[id];

    if (item) {
        document.getElementById("news-title").innerText = item.title;
        document.getElementById("news-info").innerText =
            "Date: " + item.date + " | Category: " + item.category + " | Department: " + item.dept;
        document.getElementById("news-text").innerText = item.text;
    } else {
        document.getElementById("news-title").innerText = "News item not found";
    }
}

/* ---------- 2. Filter notices by category ---------- */
function filterNotices() {
    var chosen = document.getElementById("category").value;
    var notices = document.getElementsByClassName("notice");
    var shown = 0;

    for (var i = 0; i < notices.length; i++) {
        if (chosen == "All" || notices[i].getAttribute("data-category") == chosen) {
            notices[i].style.display = "block";
            shown++;
        } else {
            notices[i].style.display = "none";
        }
    }
    document.getElementById("count").innerText = "Showing " + shown + " notice(s)";
}

/* ---------- 3. Question form validation ---------- */
function checkForm() {
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var question = document.getElementById("question").value.trim();
    var error = document.getElementById("error");

    var emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (name == "" || email == "" || question == "") {
        error.innerText = "Please fill in your name, email and question.";
        return false;
    }
    if (!emailPattern.test(email)) {
        error.innerText = "Please enter a valid email address (example: name@mail.com).";
        return false;
    }

    error.innerText = "";
    alert("Thank you " + name + "! Your question has been submitted.");
    return false;   /* false = stay on the page (there is no server in this project) */
}
