let pizza = new Promise((resolve,reject) =>{
    let shop_open = true ; 
    if(shop_open){
        resolve("Yes");
    }
    else{
        reject("No");
    }
})

pizza
.then(msg => console.log(msg))
.catch(err => console.log(err));