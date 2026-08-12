const name = document.getElementById("name");
const message = document.getElementById("message");
const email = document.getElementById("email");
const submitBtn = document.getElementById("submitBtn");
const Memo = document.getElementById("Memo");
const movie = document.getElementById("movie");
const feeling = document.getElementById("feeling");
const comment = document.getElementById("comment");
const Thanks = document.getElementById("Thanks");



function submitValues(event) {
    event.preventDefault();
    Memo.innerHTML ="<br>My name:" + name.value +"<br>message:" + message.value +"<br>email:" + email.value;
}

submitBtn.addEventListener("click", submitValues);

function commentValues(event) {
    event.preventDefault();
    Thanks.innerHTML = "<br> Movie Name: "+movie.value + "<br>My feeling: "+feeling.value + "<br>My comment: "+ comment.value;

}
submitBtn.addEventListener("click",commentValues);

