let creator = document.getElementById("creator-el")
let currentTime = document.getElementById("current-time-el")
let likeCount = document.getElementById("like-count-el")
let likeHistory = document.getElementById("like-history-el")

let likes = 0

function addLike() {
    likes += 1
    likeCount.innerText = likes
}

function saveState() {
    console.log("This Web App was created by " + creator.innerText)
    console.log("The current time is " + currentTime.innerText)
    console.log("This Web App currently has " + likeCount.innerText + " likes!")

    likeHistory.textContent += likeCount.innerText + " - "
    likes = 0
    likeCount.innerText = 0
}