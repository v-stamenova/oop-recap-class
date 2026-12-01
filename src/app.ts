const textbox: HTMLDivElement = document.getElementById("textbox") as HTMLDivElement;
const text: string = "Hello, World!";

textbox.innerText = text;
console.log("Text set in textbox:");
console.log(text);
