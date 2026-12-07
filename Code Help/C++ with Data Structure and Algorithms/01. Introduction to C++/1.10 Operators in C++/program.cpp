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

    /**
     * ? Bitwise Operator
     * - Bitwise operators work directly on the individual 0 and 1 bits of integer values instead of treating the whole number as a single unit.
     * - We have different type of bitwise operators let's explore them with example:
     */
    int numberOne = 5;  // Binary conversion: 101
    int numberTwo = 10; // Binary conversion:1010
    /**
     * ? Bitwise AND operator
     *  - This bitwise AND Operator works similar as AND Truth Table
     *
     * Let understand Bitwise operator with example:
     */

    int bitwiseAndResult = numberOne & numberTwo;
    /**
     * ? Behind the scene how this AND Operator works &
     *    5 :  0  1  0  1
     *   10 :  1 0  1  0
     *  &   :_____________
     *         0  0  0  0
     */
    cout << "Bitwise AND Result: " << bitwiseAndResult << endl; // Output is 0

    // Example 2:
    int numberThree = 9;
    int numberFour = 8;

    bitwiseAndResult = numberThree & numberFour;
    /**
     * ? Behind the scene how this AND Operator works
     *   9: 1 0 0 1
     *   8: 1 0 0 0
     *   &:___________
     *      1 0 0 0
     */
    cout << "Bitwise AND Result: " << bitwiseAndResult << endl; // Output: 8
    /**
     * To understand bITWISE AND Operator we consider AND Truth table:
     */
    cout << "Case 1: 1 && 0 Ouput:" << (1 && 0) << endl;
    cout << "Case 2: 0 && 1 Ouput:" << (0 && 1) << endl;
    cout << "Case 3: 1 && 1 Ouput:" << (1 && 1) << endl;
    cout << "Case 4: 0 && 0 Ouput:" << (0 && 0) << endl;

    /**
     * ? Bitwise OR Operator (|)
     *  Bitwise OR Operator works same as OR Truth Table
     *  Let understand with example
     *
     */

    int orBitwiseResult = numberOne | numberTwo;
    /**
     * ? Behind the scene how OR operator works:
     * 5  :  0  1  0  1
     * 10 :  1 0  1  0
     * | :_____________
     *      1 1  1  1
     */
    cout << "OR Bitwise Result: " << orBitwiseResult << endl; // Output: 15

    // Example two
    orBitwiseResult = numberThree | numberFour;
    /**
     * ? Behind the scene how this OR Operator works
     *   9: 1 0 0 1
     *   8: 1 0 0 0
     *   |:___________
     *      1 0 0 1
     *
     */

    cout << "OR Bitwise Result: " << orBitwiseResult << endl; // Output: 9

    /**
     * ? Not Bitwise Operator ~
     *   Not Bitwise operator works same as Not truth table it's flip bit's value like 1 to 0 & 0 to 1
     *   For Not bitwise operator symbol is tilde `~` to represent
     */
    cout << "Not Bitwise Result: " << (~5) << endl;
    /**
     * Behind the scene how bitwise NOT Operator works
     *  5: 00000000 00000000 00000000 00000101
     *  ~:______________________________________
     *     11111111 11111111 11111111 11111010
     */

    /**
     * ? Left Shift Bitwise Operator `<<`
     * -  Left shift bitwise operator shift integer value bit in left-position.
     * - After the shifting left bits the vacant place fill with 0.
     */
    int number = 5;
    // using left-shift operator by 2
    int leftShiftOpOutput = number << 2;
    /**
     * ? Behind the scene how left shift bitwise operator:
     *  00000000 0000000 00000000 0000101 << 2
     *  Final result: 00000000 00000000 00010100
     */
    cout << leftShiftOpOutput << endl; // Output: 20

    // Example Two:
    leftShiftOpOutput = number << 1;
    /**
     * ? Behind the scene how left shift bitwise operator:
     *  00000000 00000000 00000000 00000101 << 1
     *  Final result: 00000000 00000000 0000000 00001010
     */
    cout << leftShiftOpOutput << endl; // Output: 10

    // Example Three:
    leftShiftOpOutput = number << 4;
    /**
     * ? Behind the scene how left bitwise operator:
     * 00000000 00000000 00000000 00000101 << 4
     * Final result: 00000000 00000000 00000000 01010000
     */
    cout << leftShiftOpOutput << endl; // Output:80

    /**
     * ! Not: For understand how left Shift Operator it's multiple with the power of 2
     *   5 X 1^2 = 10
     *   5 x 2^2 = 20
     *   5 X 2^4 = 80
     */

    /**
     * ? Right-shift Bitwise Operator
     *  - Right shift bitwise operator shifts bits in right position
     *  - After shifting the bits in right those bits drop or discards from memory
     *
     *  Let understand right-shift bitwise operator with example
     */

    int rightShiftOpResult = number >> 1;
    /**
     * ? Behind the Scene how right shift operator:
     *  5: 00000000 00000000 0000000 00000101  >> 1
     *  Result: 00000000 00000000 00000000 00000010
     */
    cout << rightShiftOpResult << endl; // Output: 2

    // Example Two:
    rightShiftOpResult = number >> 2; 
    /**
     * ? Behind the Scene how right shift operator:
     *  5: 00000000 00000000 00000000 0000000101 >> 2
     * Result: 00000000 00000000 00000000 00000001
     */
    
    cout << rightShiftOpResult << endl; // Output: 1

    /**
     * !  Not: For understand how Right Shift Operator it's not accurate but divide by number * power by 2 
     */

     /**
      * ?  XOR Bitwise operator or Exclusive OR Operator `^` 
      * - The bitwise XOR (exclusive OR) operator (^) compares two numbers bit by bit and returns 1 where the bits are different and 0 where they are the same.  
      *  - Bitwise XOR operators work same as XOR Truth Table 
      * 
      * Let understand bitwise XOR Operator with example 
      */ 
     
      // Example One: XOR Apply on same int values 

      cout << (5 ^ 5)  << endl;  // Output: 0  because both side binary value is same 
      /**
       * ? Behind the scene how XOR Bitwise works 
       *  5: 1 0 1 
       *  5: 1 0 1 
       *  ^:________  
       *     0 0 0     
       */

       // Example Two: XOR Apply on different int values 
       cout << (numberOne ^ numberTwo) << endl; // Output: 15 
       /**
        * ? Behind the scene how XOR Bitwise works 
        *  5: 0 1 0 1 
        * 10: 1 0 1 0 
        * ^:__________  
        *     1 1 1 1       
        */

    /**
     * ? Truth Table of XOR 
     *   Case 1:  1 ^ 0 = 1 
     *   Case 2:  0 ^ 1 = 1 
     *   Case 3:  1 ^ 1 = 0 
     *   Case 4:  0 ^ 0 = 0 
     */
      
     /**
      * ? Assignment 
      *   - Bitwise operator works on which datatype ? 
      *   - We can use modulus operator on Float 
      *   - Understand conversion of: 
      *      -- decimal to binary 
      *      -- binary to decimal  
      *   - Type-casting in C++ 
      */

    return 0;
}
