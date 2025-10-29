//input
//stampare i numeri da 1 a 100
//ma per i multipli di 3 stampare "fizz" al posto del numero
// per i multipli di 5 stampare "buzz" al posto del numero
// per i numeri sia multipli di 3 e 5 stampare "fizzbuzz" al posto del numero

//elaborazione e output
for (let i = 1; i <= 100; i++) {
     if (i % 3 === 0 && i % 5 === 0) {
        console.log("frizzbuzz");
    } else if (i % 3 === 0) {
        console.log("frizz");
    } else if (i % 5 === 0) {
        console.log("buzz");
    } else{
        console.log(i);
    }

}


