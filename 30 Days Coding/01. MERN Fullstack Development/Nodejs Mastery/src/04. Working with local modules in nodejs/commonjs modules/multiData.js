
/**
 * We can export single methods and variables also but at the last this module.exports create wrapper of object 
 */

module.exports.superHeroes = ['Spider-man', 'Iron-man', 'Ant-man', 'Giant-men', 'Ice-man', 'Molecule-man']; 

module.exports.userInfo = {
    name:'Aayush Vyas',
    email:'aayush25vyas@gmail.com'
}

module.exports.greetingMethod = {
    sayHello:() => {
        console.log('Hello to Everyone from Nodejs'); 
    }, 
    sayThanks:() => {
        console.log('Thanks to Choose Nodejs'); 
    }

}

