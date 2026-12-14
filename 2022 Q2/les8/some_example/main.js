// const btn = document.getElementsByClassName('button');
const btn = document.querySelectorAll('.button');

// console.log(btn)

const span = document.querySelectorAll('.span');

// console.log(span);

const Counter = function(){
    this.count = 0;
    this.increase = function(){
        this.count++;
    }
}


for(let i = 0; i < btn.length; i++){

    const counter = new Counter();
    const currentBtn = btn[i];
    const currentSpan = span[i];
    currentSpan.innerHTML = counter.count;

    currentBtn.addEventListener('click', (event)=>{
    counter.increase();
    currentSpan.innerHTML = counter.count;

})


    
}

// const counter = new Counter();
// span.innerHTML = counter.count;


// btn.addEventListener('click', (event)=>{
//     // console.log(event);
//     counter.increase();
    
//   span.innerHTML = counter.count;
//     // console.log(counter.count)
// })

