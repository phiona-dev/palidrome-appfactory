//test if a word is a palidrome
const isPalidrome = (x) => {
    //return x === x.split("").reverse().join("") ? true: false
    x=x.replace(/[^A-Za-z0-9]/g, "").toLowerCase();
    let reversedWord= x.split("").reverse().join("")
    console.log("reversed word:" + reversedWord);

    return x == reversedWord
}
console.log(isPalidrome("Was it a car or a cat I saw"));
console.log(isPalidrome("tab a cat"))
console.log(isPalidrome("madam"))