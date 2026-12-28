/**
 * * Working with local modules in Nodejs 
 *  let understand how we create local modules and working with code modularity in our nodejs project 
 * 
 * Let create some basic arithmetic operation methods which we use as module 
 */


/**
 * This add method perform addition of two number  
 * @param {*} one num type 
 * @param {*} two num type 
 * @returns  addition
 */

function add(one, two) { 
    if(typeof one !== 'number' || typeof two !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return one + two
}

/**
 * This subtract method perform subtraction of two number  
 * @param {*} one num type 
 * @param {*} two num type 
 * @returns  subtraction
 */

function subtract(one,two) {
    if(typeof one !== 'number' || typeof two !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return one - two; 
}

/**
 * This multiply method perform multiplication of two number  
 * @param {*} one num type 
 * @param {*} two num type 
 * @returns  multiplication
 */
function multiply(one, two) {
    if(typeof one !== 'number' || typeof two !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return one * two; 
}

/**
 * This division method perform division of two number  
 * @param {*} one num type 
 * @param {*} two num type 
 * @returns  quotient
 */

function division(one, two) {
    if(typeof one !== 'number' || typeof two !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return one/two; 
} 

/**
 * This modulus method perform division of two number and give remainder  
 * @param {*} one num type 
 * @param {*} two num type 
 * @returns  remainder
 */

function modulus(one, two) {
    if(typeof one !== 'number' || typeof two !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return one % two; 
}

/**
 * This exponent method perform exponential operation on given number   
 * @param {*} num `num type` number value 
 * @param {*} value `num type` exponential value
 * @returns  exponential value 
 */


function exponent(num, value) {
    if(typeof  num !== 'number' || typeof value !== 'number') {
        throw new Error('arguments should be numbers')
    }
    return num ** value; 
}


/**
 * ? We have two methods in nodejs which working with module system 
 *  - Common JS: In this we have to use require('module') for importing and exporting we use module.exports 
 *  - ES6 Importing and Exporting: In Es6 We have to use import and export or export default statement 
 */

/**
 * ? First we understand common js method 
 */

module.exports = {
    add, subtract, multiply, modulus, exponent, division
}

// Here we are using module.exports for exporting our methods 

