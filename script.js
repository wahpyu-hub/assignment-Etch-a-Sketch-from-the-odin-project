const container = document.getElementById('container');
const addBtn = document.getElementById('add-value');

function createGrid(size){
    const lebarPersegi = container.clientWidth
    const ukuranPersegi = lebarPersegi / size;
    for(let i = 0; i < size * size; i++){
        
        const persegi = document.createElement('div');
        persegi.classList.add('persegi')
        persegi.style.width = ukuranPersegi + 'px';
        persegi.style.height = ukuranPersegi + 'px';
        container.appendChild(persegi);
        
        persegi.addEventListener('mouseenter', function(){

            let r = Math.floor(Math.random() * 256);
            let g = Math.floor(Math.random() * 256);
            let b = Math.floor(Math.random() * 256);

            let rgb = `rgb(${r}, ${g}, ${b})`;

            persegi.style.backgroundColor = rgb;
        })
    }
}
createGrid(16)

// variable penampung user input
let userInput = '';

addBtn.addEventListener('click', function(){
    // btn klik akan meminta input dari user sampai input yang diberikan benar

    do {
        userInput = prompt('input number between 1 - 100');

        if (userInput == null) return;

        userInput = Number(userInput);

        if(!Number.isInteger(userInput) || userInput <= 0 || userInput > 100){
            alert('the number must between 1 - 100');
        }
    } while (!Number.isInteger(userInput) || userInput <= 0 || userInput > 100);

    //ketika input sudah benar input akan dimasukan disini 
    container.innerHTML = '';
    createGrid(userInput)
    
})

// ketika input sudah di dapat akan di masukan ke dalam fungsi ini 
