let number=Number(prompt("sayı giriniz:"));
function isPerfectNumber(number){
    let toplam = 0;
    
    for(let i=2;i<=number/2;i++){
       if(number%i==0){
          toplam+=i;
        
        }
    }
    toplam+=1+number;
    if(toplam==(number*2)){
        console.log("mükemel sayi");
    }else{
        console.log("mükemek sayı değil.");
    }
}
isPerfectNumber(number);
