//все функции
function sumThree(a,b,c) {
    return a+b+c;
}

function isNegative(num) {
   return num<0;
}

function multiply(a,b) {
    return a*b;
}

function isInteger(num){
    return num% 2=== 0;
}

function percentage(total, percent) {
    return (total* percent) / 100;
}

 function lastChar(str){
    return str[str.length -1];
 }

 function toLower(str){
    return str.toLowerCase();
 }

 function contains(str, subStr){
    return str.includes(subStr);
 }

 function repeatTwice(str){
    return str + str;
 }

 function trimSpaces(str){
    return str.trim();
 }

 function andNot(a,b){
return a && !b;
 }

 function isTrue(value){
    return value===true;
 }

 function isSame(a,b){
    return a===b;
 }

 function xor(a,b){
    ( a || b ) && !(a && b);
 }

 function toggle (value){
    return !value;
 }

 function hasKey(obj, key){
    return key in obj;
 }

 function getKeys(obj){
    return Object.keys(obj).join(", ");
 }






 function isEqual(obj1,obj2){

    const keys1 = Object.keys(obj1);
    const keys2 = Object.keys(obj2);

    if(keys1.length!==keys2.length){
        return false;
    }

    for(let key of keys1){
        if(!keys2.includes(key) || obj1[key] !== obj2[key]){
            return false;
        }
    }

    return true;
 }






 function removeKey(obj, key){
    delete obj[key];
    return obj;
 }

 function  isValueEqual(obj, key, value){
    return obj[key] ===value;
 }

 function  createArray(start, end){
    let result = [];
    for(let i= start; i<= end; i++){
        result.push(i);
    }
    return result;
 }

 function contains(array, element){
   return array.includes(element);
 }

 function getLength(array){
    return array.length;
 }

 function addToEnd(array, element){
    array.push(element);
    return array;
 }
 
 function getLastElement(array){
    return array[array.length-1];
 }

 function  logElements(array){
    
 }
