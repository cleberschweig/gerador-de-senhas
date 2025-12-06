const generatePasswordButtom = document.querySelector("#generate-password")
const generatePasswordButtomElement = Document.querySelector("#generate-password")


const openCloseGeneratedButton = document.querySelector(
"#open-generated-options"
);


const generatePasswordContainer = document.querySelector("#generated-options");
const lengthInput = document.querySelector("#length");
const letrasInput = document.querySelector("#letters");
const numbersInput = document.querySelector("numbers");
const symbolsInput = document.querySelector("#symbols");
const copypassword = document.querySelector("#copy-password");

const getLetterLowercase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 97);
};

const getLetterUperCase = () => {
    return String.fromCharCode(Math.floor(Math.random() * 26) + 65);
};

const getNumber = () => {
    return Math.floor(Math.random()  * 10).toString();
};

const getSybol = () => {
    const symbols = "(){}[]=<>/,.!@#$%&*+-";
    return symbols[Math.floor(Math.random() * symbols.length)];
}

const generatePassword = (getLetterLowercase, getLetterUperCase, getNumber, getSybol) => {
    let password = ""

    const passwordLength = +lengthInput.value

    const generators = [];

    if(lengthInput.checked) {
       generators.push(getLetterLowercase, getLetterUperCase)
    }
     if(numbersInput.checked) {
       generators.push(getNumber)
    }
     if(symbolsInput.checked) {
       generators.push(getSybol)
     }

     console.log(generators.lenght);
      
     if(generators.lenght === 0) {
        return
     } 
     

    for(i = 0; i < passwordLength; i = i + generators.length) {
        generators.forEach(() => {
            const randomValue =
            generators[Math.floor(Math.random() * generators.length)]();
            
            password += randomValue;

        });
    }

    password = password.slice(0, passwordLength);
    generatePasswordButtomElement.style.display = "block"
    generatePasswordButtomElement.querySelector("h4").innerText =password;
};


generatePasswordButtom.addEventListener("click", () => {
    generatePassword(
         getLetterLowercase,
        getLetterUperCase,
        getNumber,
        getSybol
    );
});

openCloseGeneratedButton.addEventListener("click", () => {
    generatePasswordContainer.classList.toggle("hide");
});

copypasswordButton.addEventListener("click",(e) => {
    e.preventDefault()

    const password = generatePasswordButtomElement.querySelector("h4").innerText;

    navigator.clipboard.writeText(password).then(() => {

        copypasswordButton.innerText = "senha copiada com sucesso!";

        setTimeout(() => {
            copypasswordButton.innerText = "copiar"

        }, 100)    
        })
    });