
let countBtn = document.getElementById('counter')
let incrementBtn = document.getElementById('incrementBtn')
let decrementBtn = document.getElementById('decrementBtn')
let resetBtn = document.getElementById('resetBtn')

let count = 0;

function UpdateCount(){
  counter.innerHTML = count;

};

// incrimentBtn

incrementBtn.addEventListener('click', () =>{
  count++;
  UpdateCount();
})

// decrementBtn
decrementBtn.addEventListener('click',()=>{
  count--;
  UpdateCount();
})

// resetBtn
resetBtn.addEventListener('click',()=>{
  count = 0 ;
  UpdateCount();
})


