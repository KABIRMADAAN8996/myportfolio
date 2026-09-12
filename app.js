// let greetheading = document.querySelector("#profileheading1");

// function changeGreet(data, delay){
//     return new Promise((resolve, reject) => {
//         setTimeout(() => {
//             greetheading.innerText = data;
//             greetheading.style.color = "#38bdf8";
//             resolve();
//         }, delay);
//     });
// }

// async function addData() {
//     while(true){
//         await changeGreet("Hi!", 2000);
//         await changeGreet("Hello!", 2000);
//         await changeGreet("Bonjour!", 2000);
//         await changeGreet("Namaste!  (नमस्ते)", 2000);
//         await changeGreet("Ciao!", 2000);
//         await changeGreet("Konnichiwa (こんにちは)", 2000);
//     }
// }

// addData();

document.addEventListener("DOMContentLoaded", () => {
    const greetheading = document.querySelector("#profileheading1");
    const greetings = [
        "Hi!",
        "Hello!",
        "Bonjour!",
        "Namaste!  (नमस्ते)",
        "Ciao!",
        "Konnichiwa (こんにちは)"
    ];

    const wait = (delay) => new Promise((resolve) => setTimeout(resolve, delay)); //delay function

    async function typeWord(word) {
        for (let i = 0; i <= word.length; i++) {
            if (greetheading) {
                greetheading.innerText = word.substring(0, i);
            }
            await wait(100);
        }
    }

    async function deleteWord(word) {
        for (let i = word.length; i >= 0; i--) {
            if (greetheading) {
                greetheading.innerText = word.substring(0, i);
            }
            await wait(60);
        }
    }

    async function runTypewriter() {
        let index = 0;
        while (true) {
            const currentWord = greetings[index];
            
            await typeWord(currentWord);
            await wait(1500); 
            
            await deleteWord(currentWord);
            await wait(500); 
            
            index = (index + 1) % greetings.length;
        }
    }

    runTypewriter();
});