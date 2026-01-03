function cont(num) {
        if(num < 10) {
            console.log('1 cifra');
        } else if(num >= 10 && num < 100) {
            console.log('2 cifre');
        } else if(num >= 100 && num < 1000) {
            console.log('3 cifre');
        } else if( num >= 1000 && num < 9999) {
            console.log('4 cifre'); 
        } else if(num >= 9999) {
            console.log('Numero troppo grande');
        } else {
            console.log(num); 
        }

    }
    


cont(20000);