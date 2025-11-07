let selectedprodcut=document.getElementById('selector');
let price=document.getElementsByClassName('pri')[0];
let quantity=document.getElementsByClassName('quant')[0];
let amount=document.getElementsByClassName('amt')[0];
let addBtn=document.getElementsByClassName('add')[0];
let serno=document.getElementsByClassName('count')[0];
let product=document.getElementsByClassName('product-name')[0];
let ProQuant=document.getElementsByClassName('pro-quantity')[0];
let proAmnt=document.getElementsByClassName('pro-amount')[0];
let total=document.getElementsByClassName('Tot')[0];
let printBtn=document.getElementsByClassName('print')[0];
let i=0
let length=proAmnt.children.length;
let j=-1;
// FUNCTIONS AND EVNT LISTNERS WORKING
function quant(){
        amount.innerHTML=price.innerHTML*quantity.value;
    
    }
selectedprodcut.addEventListener('change',()=>{
    if(selectedprodcut.value=='coffee'){
        price.innerHTML=300;
        quant()
    }else if(selectedprodcut.value=='Chai'){
        price.innerHTML=150;
        quant();

    }else if(selectedprodcut.value=='Biscuit'){
        price.innerHTML=50;
        quant()
    }else{
        price.innerHTML=120;
        quant()
    }
})

addBtn.addEventListener('click',()=>{
    i++;
    j++;
    let p = document.createElement('p');
    p.innerHTML=i;
    serno.appendChild(p);
    let prod = document.createElement('p');
    prod.innerHTML=selectedprodcut.value;
    product.appendChild(prod);
    let qnt = document.createElement('p');
    qnt.innerHTML=quantity.value;
    ProQuant.appendChild(qnt);
    let amt = document.createElement('p');
    amt.innerHTML=amount.innerHTML;
    proAmnt.appendChild(amt);

   total.innerHTML =Number(total.innerHTML) + Number(proAmnt.children[j].innerHTML);
        
})

printBtn.addEventListener('click',()=>{
    print()
})
