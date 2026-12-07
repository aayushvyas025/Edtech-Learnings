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

    /**
     * ? Arithmetic Operators
     * When we have to perform mathematical operation on operands than we use arithmetic operators.
     *
     * Let understand different type of arithmetic operator with examples
     */
    int numOne = 50;
    int numTwo = 25;
    int numThree = 25;

    // addition operator  `+`
    int addition_result = numOne + numTwo;
    cout << addition_result << endl; // Output: 75

    // subtraction operator `-`
    int subtraction_result = numOne - numTwo;
    cout << subtraction_result << endl; // Output: 25

    // multiplication operator `*`
    int multiplication_result = numOne * numTwo;
    cout << multiplication_result << endl; // Output: 1250

    // Division operator `/`
    //! division operator returns quotient
    int division_result = numOne / numTwo;
    cout << division_result << endl; // Output: 2

    // Modulus operator `%`
    int modulus_result = numOne % numTwo;
    cout << modulus_result << endl; // Output: 0

    /**
     * ? Case - Typecasting in arithmetic operator
     *
     */
    cout << (5 / 2) << endl; // Output: here we get 2 instead 2.5
    cout << (7 / 2) << endl; // Output: here we get  3 instead 3.5
    /**
     * So here our decimal part is trimmed off and get original result so instead of integer we have to use float value
     * ? So here we have to do type-casting  which means when we convert one datatype to another datatype
     *  for example  int/int --> int , float/int --> float and double/int --> double
     */

    cout << (5.0 / 2) << endl; // Output: 2.5
    cout << (7.0 / 2) << endl; // Output: 7.5

    /**
     * ? Relational Operators
     *  - Relational operators compare two operands on the basis of greater, smaller, equal or un-equality and it return always boolean value
     *   - Let understand different type of relational operator with practical examples
     */

    /**
     * ? greater than relational operator '>'
     *  To compare greater than between two operands  and it return boolean value
     */
    bool greaterThanResult = numOne > numTwo;
    cout << "Greater than Result: " << greaterThanResult << endl; // Output: 1 as true

    greaterThanResult = numTwo > numOne;
    cout << "Greater than Result: " << greaterThanResult << endl; // Output: 0 as false

    /**
     * ? greater than equal operator '>='
     *  - This operator checks two condition:
     *   -- greater than between two operands
     *   -- operands are equal or not
     *  - this operator also return boolean value.
     */

    bool greaterThanEqualResult = numOne >= numTwo;                          // 50 >= 25
    cout << "Greater-than Equal Result: " << greaterThanEqualResult << endl; // Output: 1 as true

    greaterThanEqualResult = numTwo >= numOne;                               // 25 >= 50
    cout << "Greater-than Equal Result: " << greaterThanEqualResult << endl; // Output: 0 as false

    greaterThanEqualResult = numTwo >= numThree;                             // 25 == 25
    cout << "Greater-than Equal Result: " << greaterThanEqualResult << endl; // Output: 1 as true

    /**
     * ? Smaller than Operator '<'
     *  - To compare smaller than between two operands
     *  - This operator also return boolean value.
     */

    bool smallerThanResult = numOne < numTwo;                     // 50 < 25
    cout << "Smaller Than Result: " << smallerThanResult << endl; // Output: 0 as false

    smallerThanResult = numTwo < numOne;
    cout << "Smaller Than Result: " << smallerThanResult << endl; // Output: 1 as false

    /**
     * ? Smaller Than Equal Operator '<='
     *  - Similar like greater than equal operator it also checks two condition.
     *    -- Checks smaller than between two operands.
     *    -- Checks if the two operands are equal to each other.
     *  - This operator also return boolean result
     */

    bool smallerThanEqualResult = numOne <= numTwo;                          // 50 <= 25
    cout << "Smaller-than Equal Result: " << smallerThanEqualResult << endl; // Output: 0 as false

    smallerThanEqualResult = numTwo <= numOne;                               // 25 <= 50
    cout << "Smaller-than Equal Result: " << smallerThanEqualResult << endl; // Output: 1 as true

    smallerThanEqualResult = numTwo <= numThree;                             // 25 == 25
    cout << "Smaller-than Equal Result: " << smallerThanEqualResult << endl; // Output: 1 as true

    /**
     * ? Equality Operator '=='
     *  - Equality operator checks if the two operands are equal to each-other or not.
     *  - Equality operator also return boolean value.
     */

    bool equalityResult = numOne == numTwo;                // 50 == 25
    cout << "Equality result: " << equalityResult << endl; // Output: 0 as false

    equalityResult = numTwo == numThree;                   // 25 == 25
    cout << "Equality result: " << equalityResult << endl; // Output: 1 as true

    /**
     * ? In-equality operator "!="
     *  - In-equality operator checks if the two operands are not equal to each-other or not.
     *  - Inequality operator return boolean value.
     */
    bool inequalityResult = numOne != numTwo;                   // 50 != 25
    cout << "In-equality result: " << inequalityResult << endl; // Output: 1 as true

    inequalityResult = numTwo != numOne;                        // 25 != 50
    cout << "In-equality result: " << inequalityResult << endl; // Output: 1 as true

    inequalityResult = numTwo != numThree;                      // 25 != 25
    cout << "In-equality result: " << inequalityResult << endl; // Output: 0 as false

    /**
     * ? Logical Operators
     *  - Logical operators are used to create logics for logical flow statement mainly.
     * - This operators also return boolean value.
     *  - Logical operators mainly of three  type
     *    -- AND Operator (&&)
     *    -- OR Operator (||)
     *    -- NOT Operator (!)
     *
     */

    /**
     * ? AND Operator (&&)
     * - In AND operator all the given conditions should be true than only it returns true result otherwise return false result
     * - AND Operator valid all conditions and if all condition was true than it return true result.
     * Let understand AND Operator with example:
     */

    bool conditionOne = 25 > 50; // here this condition fail
    bool conditionTwo = 50 > 25;
    bool conditionThree = 20 == 20;

    bool andOperatorResult = conditionOne && conditionTwo && conditionThree;
    cout << andOperatorResult << endl; // Output: 0 as false

    // let update condition one
    conditionOne = 25 < 50;

    andOperatorResult = conditionOne && conditionTwo && conditionThree;

    cout << andOperatorResult << endl; // Output: 1 as true

    /**
     * To understand AND Operator we consider as AND Truth table:
     */
    cout << "Case 1: 1 && 0 Ouput:" << (1 && 0) << endl;
    cout << "Case 2: 0 && 1 Ouput:" << (0 && 1) << endl;
    cout << "Case 3: 1 && 1 Ouput:" << (1 && 1) << endl;
    cout << "Case 4: 0 && 0 Ouput:" << (0 && 0) << endl;

    /**
     * ? OR Operator (||)
     * - OR Operator checks first true condition among all conditions than returns true result or if all conditions are failed than it returns false result.
     * - This OR Operator returns the first true condition than don't checks other condition which known as Short-Circuit.
     *
     * Let understand OR Operator with example
     */

    bool orOperatorResult = conditionOne || conditionTwo || conditionThree;
    cout << orOperatorResult << endl; // Output: 1 as true

    /**
     * To understand OR Operator we consider as OR Truth table:
     */
    cout << "Case 1: 1 || 0 Output " << (1 || 0) << endl;
    cout << "Case 2: 0 || 1 Output " << (0 || 1) << endl;
    cout << "Case 3: 0 || 0 Output " << (0 || 0) << endl;
    cout << "Case 4: 1 || 1 Output " << (1 || 1) << endl;

    /**
     * ? NOT Operator !
     *  - Not operator just return the reverse boolean value of given condition and vice-versa
     * Let understand with example NOT Operator
     */

    cout << !conditionOne << endl;    // Output: 0 as false
    cout << !(!conditionTwo) << endl; // Output: 1 as true

    /**
     * To understand NOT Operator we consider as NOT truth table:
     */
    cout << "Case 1: !1 Output: " << !1 << endl;
    cout << "Case 2: !0 Output: " << !0 << endl;
    
    return 0;
}
