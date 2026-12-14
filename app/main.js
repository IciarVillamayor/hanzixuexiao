let body = document.querySelector("body")
let buttonsLevel = document.querySelectorAll(".buttonLevel")
let mainWord = document.querySelector(".chineseWord")
let wordInfo = document.querySelector(".wordInfo")
let translation = document.querySelector(".translation")

//SECCIONES
let practicaSection = document.querySelector(".practica")
let glosarioSection = document.querySelector(".glosario")


//BUTTONS DESKTOP
let nextArrow = document.querySelector(".rightArrow")
let prevArrow = document.querySelector(".leftArrow")
let eyeButton = document.querySelector(".eyeButton")

//BUTTONS MOBILE
let nextArrowMobile = document.querySelector(".rightArrowMobile")
let prevArrowMobile = document.querySelector(".leftArrowMobile")
let eyeButtonMobile = document.querySelector(".eyeButtonMobile")

// NAV
let practicaButton = document.querySelector(".practicaButton")
let glosarioButton = document.querySelector(".glosarioButton")


let datitos
let position = 0;
let shuffledWords;
// fetching data
fetch("data/data.json")
.then(res => res.json())
.then(data=>{
    datitos = data;
    addInteractions()
    // ALEATORIZA LAS PALABRAS

    shuffledWords = datitos
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value)

    // SACA LAS PALABRAS
    pintarPalabras(shuffledWords)
    // pintarTabla(datitos)
    // AUDIO BUTTON PLAYER

    
})

// PONE LA FLECHITA DESHABILITADA
if(position === 0){
    prevArrow.classList.add("disabled")
}

const addInteractions = ()=>{
    //LEVEL INTERACTIONS
    levelInteraction()
    // NEXT/PREV/EYE BUTTONS
    buttonInteractions();
    //BODY KEYBOARD INTERACTIONS 
    keyboardInteractions()  
    
    //NAV INTERACTIONS
    // navInteractions();
}

const levelInteraction = ()=>{
 buttonsLevel.forEach(button=>{
        button.addEventListener("click", ()=>{
            //estético
            button.classList.toggle("active")
            wordInfo.classList.add("hidden")
            eyeButton.classList.remove("active")
            eyeButton.classList.remove("pressing") 
            //funcional
            getLevelsWords(datitos);
        })
    })
}
const buttonInteractions = ()=>{
    eyeButton.addEventListener('mousedown', ()=>{
        eyeButton.classList.add("pressing")
    })
    eyeButton.addEventListener('click', ()=>{
        eyeButton.classList.add("pressing")
    })
    eyeButton.addEventListener('mouseup', ()=>{
        wordInfo.classList.remove("hidden")
        eyeButton.classList.add("active")
    })
    eyeButtonMobile.addEventListener('click', ()=>{
        wordInfo.classList.remove("hidden")
        eyeButton.classList.add("active")
    })
    prevArrowMobile.addEventListener('click', ()=>{
         if(position > 0){
                wordInfo.classList.add("hidden")
                prevArrow.classList.remove("pressing")
                eyeButton.classList.remove("active")
                eyeButton.classList.remove("pressing") 
                position--
                pintarPalabras(shuffledWords)
            } 
            if(position == 0){
                
                prevArrow.classList.add("disabled")
            
            } 
    })
    prevArrow.addEventListener('click', ()=>{
         if(position > 0){
                wordInfo.classList.add("hidden")
                prevArrow.classList.remove("pressing")
                eyeButton.classList.remove("active")
                eyeButton.classList.remove("pressing") 
                position--
                pintarPalabras(shuffledWords)
            } 
            if(position == 0){
                
                prevArrow.classList.add("disabled")
            
            } 
    })
    nextArrowMobile.addEventListener('click', ()=>{
            wordInfo.classList.add("hidden")
            nextArrow.classList.remove("pressing")
            eyeButton.classList.remove("active")
            eyeButton.classList.remove("pressing") 
            position++
          
            pintarPalabras(shuffledWords)
            prevArrow.classList.remove("disabled")
    })

    nextArrow.addEventListener('click', ()=>{
          wordInfo.classList.add("hidden")
            nextArrow.classList.remove("pressing")
            eyeButton.classList.remove("active")
            eyeButton.classList.remove("pressing") 
            position++
          
            pintarPalabras(shuffledWords)
            prevArrow.classList.remove("disabled")
    })
}
const keyboardInteractions = ()=>{
   //KEYDOWN
    body.addEventListener('keydown', (e)=>{
        if(e.code === "Space"){
            eyeButton.classList.add("pressing")
        }
        if(e.code === "ArrowRight"){
        
            nextArrow.classList.add("pressing")
            
        }
        //IF PREVIOUS
        if(e.code === "ArrowLeft"){
    
            if(position > 0){
                prevArrow.classList.add("pressing")  
            } else{
                prevArrow.classList.add("disabled")
            }
        }
    })
    //KEYUP
    body.addEventListener('keyup', (e)=>{
        // IF SPACE
        if(e.code === 'Space'){
            e.preventDefault()
            wordInfo.classList.remove("hidden")
            mainWord.classList.add("infoShown")
            eyeButton.classList.add("active")
            
        }
        // IF NEXT
        if(e.code === "ArrowRight"){
            wordInfo.classList.add("hidden")
            mainWord.classList.remove("infoShown")
            nextArrow.classList.remove("pressing")
            eyeButton.classList.remove("active")
            eyeButton.classList.remove("pressing") 
            position++
          
            pintarPalabras(shuffledWords)
            prevArrow.classList.remove("disabled")
        }

        //IF PREVIOUS
        if(e.code === "ArrowLeft"){
            if(position > 0){
                wordInfo.classList.add("hidden")
                prevArrow.classList.remove("pressing")
                eyeButton.classList.remove("active")
                eyeButton.classList.remove("pressing")
                mainWord.classList.remove("infoShown")
                position--
                pintarPalabras(shuffledWords)
            } 
            if(position == 0){
                mainWord.classList.remove("infoShown")
                prevArrow.classList.add("disabled")
            
            } 
        }
    })
}
// const navInteractions = ()=>{
//     practicaButton.addEventListener('click', (e)=>{
//         navFunctionality(e)
//     })
//     glosarioButton.addEventListener('click', (e)=>{
//         navFunctionality(e)
//     })
// }

// const navFunctionality = (e)=>{
//     if(e.target.closest(".navButton").classList.contains("practicaButton")){
//         console.log("HOLA")
//         practicaSection.classList.remove("hidden")
//         glosarioSection.classList.add("hidden")
//         practicaButton.classList.add("active")
//         glosarioButton.classList.remove("active")
//     } 

//     if(e.target.closest(".navButton").classList.contains("glosarioButton")){
//         console.log("HOLA")
//         practicaSection.classList.add("hidden")
//         glosarioSection.classList.remove("hidden")
//         glosarioButton.classList.add("active")
//         practicaButton.classList.remove("active")
//     }
// }
//FUNCIONALIDADESSSSSSSSSS

//FILTRAR POR NIVELES SELECCIONADOS
const getLevelsWords = (datos)=>{
    position = 0;
    //filter which levels are selected
    let filteredLevels = [];
    buttonsLevel.forEach(button=> {
        if(button.classList.contains("active"))
            filteredLevels.push(button.id)
    })
    

    //get words
    let words = []
    let levelWords = [];

    if(filteredLevels.length === 0){
        words = datos;
    } else{
        filteredLevels.forEach(level=>{
        levelWords = datos.filter(word=> word.level == level)
        levelWords.forEach(word => words.push(word))
        })
    }

    shuffledWords = words
        .map(value => ({ value, sort: Math.random() }))
        .sort((a, b) => a.sort - b.sort)
        .map(({ value }) => value)
    pintarPalabras(shuffledWords)
    pintarTabla(words)
}

//PINTAR LA PALABRA QUE TOCA
const pintarPalabras = (palabritas)=> {
    let palabrasAMostrar = palabritas;
    
    mainWord.innerHTML = `<h2>${palabrasAMostrar[position].hanzi}</h2>`
   
    // wordInfo
    translation.innerHTML = `
       <span class="hskLevel">HSK ${palabrasAMostrar[position].level}</span>
       <span>${palabrasAMostrar[position].pinyin_tone}</span>
        <div class="translation">
         <span class="typeWord">${palabrasAMostrar[position].pos}</span>
            
            <span>${palabrasAMostrar[position].english}</span>
        </div>
    `
    let audioButton= document.querySelector(".audioVolume")


}

// const pintarTabla = (palabritas)=>{
//     let table = document.querySelector(".glosarioTabla")
//     let palabrasAMostrar = palabritas;
//     let html = `
//                 <tr>
//                     <th>#</th>
//                     <th>HSK</th>
//                     <th>Hanzi</th>
//                     <th>Pinyin</th>
//                     <th>Tipo de palabra</th>
//                     <th>Traducción (ENG)</th>
//                 </tr>
//     `
//     palabrasAMostrar.forEach((palabra, i)=>{
//         html += `
//             <tr>        
//                     <td>${i + 1}</td>
//                     <td>${palabra.level}</td>
//                     <td>${palabra.hanzi}</td>
//                     <td>${palabra.pinyin_tone}</td>
//                     <td>${palabra.pos}</td>
//                     <td>${palabra.english}</td>
//             </tr>
//         `
//     })
//     table.innerHTML = html;
// }
//DETECTAR ZONA DEL MENÚ


