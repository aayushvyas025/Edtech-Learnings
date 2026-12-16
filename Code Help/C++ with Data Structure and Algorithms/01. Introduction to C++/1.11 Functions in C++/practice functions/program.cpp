#include <iostream>
using namespace std;

/**
 * ? Write function which multiply three integers:
 *
 */

int getMultiplication(int one, int two, int three)
{
    int result = one * two * three;
    return result;
}

/**
 * ? Write function to print your name n times
 */

void printNameNTimes(int n)
{
    string username;
    cout << "Enter your name: " << endl; 
    getline(cin, username);

    for (int num = 0; num < n; num++)
    {
        cout << username << endl;
    }
}

/**
 * ? Write function which print table of n number
 */

void printTable(int n)
{
    for (int num = 1; num <=10; num++)
    {
        cout << n << " X " << num << " = " << (num * n) << endl;
    }
    // return n; //! error: return-statement with a value, in function returning 'void'
    //* case: We can return void but can't return data otherwise it give error
    return;
}

/**
 * ? Write program which convert degree into Celsius
 */

bool convertFahIntoCel(int far)
{
    // formula = (Fahrenheit - 32) / 1.8 or (Fahrenheit - 32) X 5/9
    bool conversion = ((far - 32) / 1.8);
    return conversion;
}

/**
 * ? Write program which convert character into uppercase
 */

char convertCharIntoUpperCase(char character)
{
    char upperCaseChar = character - 'a' + 'A';
    return upperCaseChar;
}

int main()
{
    /**
     * Let call all function sequential
     */
    
     //? first func
    // int resultOne = getMultiplication(6, 12, 18);
    // cout << "Result of getMultiplication func: " << resultOne << endl; 
    
     //? second func
    // printNameNTimes(10);  
    
     //? third func
    // printTable(11); 
    
     //? fourth func
//    int resultCel= convertFahIntoCel(32); 
//    cout << resultCel ; 
   

     //? fifth func 
     char lowerCaseChar = convertCharIntoUpperCase('a'); 
     cout << lowerCaseChar << endl; 


    return 0;
  
    /**
     * ? Assignment:  
     *   Write a function to print counting from 1 to 100 
     *   Write a function to find simple interest 
     *   Write a function to print prime number from 1 to 100 
     *   Write a function check whether some is eligible for voting or not. 
     *  Write a SIP calculator using function's concepts
     */


}