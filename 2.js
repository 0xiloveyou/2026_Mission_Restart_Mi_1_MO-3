/* 
undefined --> not definced 

let akm = undefined
------------------------------------------------
function sum(a,b){
    const total = a+b;
    
}
console.log(sum(4)) // value of b is undefince cause we only passed 1 argumnet

--------------------------------------------

function sum(a,b){
    const total = a+b;
    
}
const res = sum(4,5)
console.log("result is ", res) 

// undefince cause we didn't returned anythin from the fucntion 
--------------------------------------------

function sum(a,b){
    
    if(a=== undefined || b === undefined) return;
    else return a+b;
    
}
const res = sum(4)
console.log("result is ", res) 


-------------------------------------------------

const akm = {
    name : 'akd',
    id : 3
}

console.log(akm.color) // color property is not available 
                      // that's why undefined


-------------------------------------------------

const akm = [3,4,3,3]
console.log(akm[9]) 

// 9th index is not available --> undefinced 


------------------------------------------------


const akm = ['sdkf', 'sdfsf', 'sfdasf']

delete akm[1];

console.log(akm[1])

// after delete id we try to acess then undefinced 


-------------------------------------------------



console.log(typeof undefined)
console.log(typeof null)

---------------------------------------------------
------------------------------------------------------
----------------------------------------------------------

*/

