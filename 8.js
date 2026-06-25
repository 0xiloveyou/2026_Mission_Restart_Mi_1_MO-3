/*   // -------------->> function clouser

function akm(){

    /// we can return anything like array object 

    // now retruning fucntion 

    function groga (){
        console.log(meow);
    }
}
console.log(akm)

------------------------------------------------

function akm(){

    function groga (){
        console.log(meow);
    }

    return groga
}
const meow = akm();
console.log(meow())

// retruning a fucniton fraom a fucntion 
--------------------------------------------

//  another way 

function akm(){

    return function groga (){
        console.log(meow);
    }
}
const meow = akm();
console.log(meow())

--------------------------------------------


function counter(){

    let count = 10;

    return function(){ // count is using same refreance 
                      // that's why increment 
        count += 1;
        console.log("innder value of count = ", count)
    }
}

const inner = counter()
inner()
inner()
inner()


-------------------------------------------------


function counter(){

    let count = 10;

    return function(){ // count is using same refreance 
                      // that's why increment 
        count += 1;
        console.log("innder value of count = ", count)
    }
}

const akm = counter()
akm()
akm()
akm()

console.log('--------------------------------')

const groga = counter()
groga()
groga()

console.log('------------------')

akm()


-------------------------------------------------
------------------------------------------------
-------------------------------------------------
---------------------------------------------------
------------------------------------------------------
----------------------------------------------------------

*/

