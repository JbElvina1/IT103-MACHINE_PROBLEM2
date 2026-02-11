document.querySelector("#sentenceB").addEventListener("click", function(){
    let sentence = document.querySelector("#sentence1").value;
    let text = document.querySelector("#sentence2").value;

    if (sentence.includes(text)) {
        document.querySelector("#sentenceO").textContent = "Found";
    } else {
        document.querySelector("#sentenceO").textContent = "Not Found";
    }
});