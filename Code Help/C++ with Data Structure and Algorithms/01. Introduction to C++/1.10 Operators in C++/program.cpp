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

    a += 100;                                                          // unary addition arithmetic operator
    cout << " unary addition arithmetic operator " << a << endl;       // Output: 125
    a -= 25;                                                           // unary subtraction arithmetic operator
    cout << " unary subtract arithmetic operator " << a << endl;       // Output: 100
    a *= 5;                                                            // unary multiplication arithmetic operator
    cout << " unary multiplication arithmetic operator " << a << endl; // Output: 500
    a /= 5;                                                            // unary division arithmetic operator
    cout << " unary division arithmetic operator " << a << endl;       // Output: 100
    //! unary division arithmetic operator returns quotient
    a %= 2;                                                    // unary modulus arithmetic operator
    cout << " unary modulus arithmetic operator" << a << endl; // Output: 0
    //! unary modulus arithmetic operator return remainder

    /**
     * ? 3. Increment and Decrement operator
     *  increment and decrement operator are use to increment and decrement value by 1
     *  This both operators are of two types
     *
     * ? 3.1 increment operator
     *  - increment operator use to increment operand by 1.
     *  - increment operator are of two type prefix and postfix
     *
     * ? prefix increment operator: In prefix increment operator first operand value is increase by one than evaluate.
     * ? postfix increment operator: In postfix first operand value evaluate than increase by one
     *
     */

    /**
     * Examples of increment operator
     */
    // prefix increment
    ++a; // here value 1
    cout << "value of a after prefix increment operator " << a << endl;
    // postfix increment
    cout << "value of a after postfix increment operator " << a++ << endl;
    cout << "Value of a " << a << endl;

   /**
    * ? 3.2 decrement operator 
    *   - decrement operator decrease value by 1 
    *   - this decrement are also of two type  
    *  
    * ? prefix decrement operator: In prefix operand value first decrease than evaluate the result or value.
    * ? postfix decrement operator: In postfix operand value first evaluate than decrease by 1. 
    */

    /**
     * Example of decrement operator 
     */
    // prefix decrement operator 
    --a; 
    cout << "value of a after postfix decrement operator " << a << endl; 
    // postfix decrement operator 
    cout << "Value of a after postfix decrement operator " << a-- << endl; 
    cout << "Value of a " << a << endl;  

    /**
     * ? Binary Operators 
     *  - When we perform operation on two operands than it's known as binary operators 
     *  - Let explore and understand different type of binary operators with examples 
     */

    return 0;
}
