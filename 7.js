/* 

// premetaive 
// pass  by value 

function mul(a,b){
    a += 7
    b += 6
    return x*y;
}
const a = 5
const b = 6
console.log(mul(a,b))

------------------------------------------------


// object 
// non premetaic 
// pass by referaece 

const akm = { id : 6, name : 'dkfmd' }
const groag = { id : 6, name : 'dkfmd' }

function modfy(a,b){
    a.id = 0
    b.id = 0
}
modfy(akm, groag);

console.log(akm, groag)


--------------------------------------------

function sum(a,b){
 
    // inside we can only get first 2 
    // to get all we can use arguments
    console.log(arguments)

    // not an array >> array like object 

}
sum(3,4,4,5,3)


--------------------------------------------

function sum(a,b){
 
    const akm = [...arguments] // array consversion
    // now we can use map , fileter etc 

}
sum(3,4,4,5,3)
-------------------------------------------------
-------------------------------------------------
------------------------------------------------
-------------------------------------------------
---------------------------------------------------
------------------------------------------------------
----------------------------------------------------------

*/

function sum(a,b){
 
    const akm = [...arguments]
    

}