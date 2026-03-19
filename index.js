// function
// function getName(){
//     alert("Hello Islam")
// }

// getName()
// getName()

// let title="Alma";
// var box="darbyz"
// var box="alma"
// if(true){
//     // let title="juzum"
//     var box="koon"
//     console.log(box);
// }
// console.log(box);

// let user="Ayjigit"
// function setName(){
//     let item=`Hello ${user}`
//     let about="Hy "+user
//     console.log(item);
// }
// setName()
// console.log(item);

// function show(){
//     let age=17;

//     function setNumber(){
//         let sum=age+32
//         console.log(sum);
        
//     }
//     setNumber()
// }
// show()

// function about(title){
//     console.log(title);
    
// }
// about("Banan")
// about("almurut")

// function info(a,b=3){
//     if (a<b){
//         alert(a+b)
//     }
//     else if(a>b){
//         alert(a-b)
//     }else{
//         alert(a*b)
//     }

// }
// info(4,7) //11
// info(12,5) //7
// info(14) //11
// info(6,6)//36
// info(19,0)


// getNumber(6,9)
// Function Declaration
//  function getNumber(a,b){
//      alert(a+b)
// }

// // Function Expression

// let sum=function(x,y){
//     alert(x*y)
// }
// sum(12,8)

// // Arrow function

// let checkNumber=(a,b)=>alert(a + b)

// checkNumber(3, 8)

let age=prompt("Жашыныз канчада")
jash()
function jash(){
    if(age>=18){
        alert("кирууго болот")
    }else{
        let ques=confirm("ата-энениз руксат береби")
        if(ques){
            alert("кирууго болот")
        }else{
            alert("кирууго болбойт")
        }
    }

}