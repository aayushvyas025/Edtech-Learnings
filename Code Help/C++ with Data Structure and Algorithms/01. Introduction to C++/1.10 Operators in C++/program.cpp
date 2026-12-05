#include <iostream>
using namespace std;

int main()
{
    /**
     * * Operators in C++
     *
     * ? Operators in Programming language
     * - Operators are the inbuilt symbols or keywords which helps to perform operations on the data and this data is also known as operands.
     *  - Operators are of different types which perform different operations. let explore different type of operators
     */

    /**
     * ? Unary Operators
     *  When we perform operation on single operands than it's known as Unary operators
     *  Let understand different type of unary operator with practical example:
     *
     * ? 1. Assignment operator  '='
     *   assignment operator mainly use to assign operand (data) to variables.
     */

    int a = 25; // Here we use `=` assignment operator
    cout << a << endl; 

    /**
     * ? 2. Unary arithmetic operator 
     *  we use unary arithmetic operator to update operand (data) with arithmetic operations
     *  practical understand different type of unary arithmetic operator  
     *  
     */ 

     a += 100; // unary addition arithmetic operator 
     cout << " unary addition arithmetic operator " << a << endl; // Output: 125  
     a-=25; // unary subtraction arithmetic operator 
     cout << " unary subtract arithmetic operator " << a << endl; // Output: 100 
     a *=5; // unary multiplication arithmetic operator 
     cout << " unary multiplication arithmetic operator " << a << endl; // Output: 500 
     a /=5; // unary division arithmetic operator 
     cout << " unary division arithmetic operator " << a << endl; // Output: 100 
     //! unary division arithmetic operator returns quotient 
     a %=2; // unary modulus arithmetic operator 
     cout << " unary modulus arithmetic operator" << a << endl; // Output: 0 
    //! unary modulus arithmetic operator return remainder 

    /**
     * ? 3. 
     */
    return 0;
}
