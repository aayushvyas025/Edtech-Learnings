#include <iostream>

using namespace std;

int main()
{
    /**
     * ? Introduction to Type Casting:
     *  - It allows you to change the data type of a variable from one type to another.
     *  - Crucial when you need to perform operations involving variables of different data types, ensuring that the data is handled correctly.
     *  For example convert int datatype ---> float datatype or float datatype --> int data type or char data type ---> int datatype etc.
     *
     * ? Different type of casting:
     *  Mainly we have two type of type casting first is implicit type-casting and explicit type-casting understand both with examples
     *
     * ? 1. Implicit Type-conversion:
     *  - Implicit type-conversion mainly converts one type to another type by automatic type conversion by c++ compiler.
     *  - Compiler automatically converts one data type to another during an operation.
     *  - This happen when you perform operations involving variables of different datatypes, and the compiler promotes one type to larger type to maintain precision. (Here precision means who preserve actual data without truncate)
     *
     * Let understand implicit type conversion with example:
     *
     */

    /**
     * Example: Int datatype to Float datatype & Float datatype to Int Datatype Type Conversion
     */
    int num_one = 20;
    float num_two = 15.5;

    // case one: convert float into int type
    int intTypeResult = num_one + num_two;
    cout << "Float to Int Type Conversion: " << intTypeResult << endl; // Output: 35 here .5 is trimmed

    // case two: convert int type into float type
    float floatTypeResult = num_one + num_two;                           //! compiler preferred this method.
    cout << "Int to Float Type Conversion: " << floatTypeResult << endl; // Output: 35.5 here actual value we get as result
    // Let's see from below operation which datatype takes precision by compiler:
    cout << (num_one + num_two) << endl; // Output 35.5 float takes precision

    /**
     * Example: Char datatype to Int datatype & Int datatype to char datatype Type Conversion
     */
    char letter = 'A';

    int charInt = letter + 1;
    cout << "Char Datatype to Int Datatype Conversion: " << charInt << endl; // Output: 66 ;  

    char intChar = charInt;  
    cout << "Int Datatype to Char Datatype Conversion: " <<  intChar << endl; // Output: B 

    /**
     * ? Explicit Type Conversion 
     * - Explicit type conversion is which data type convert to another by manual need by user or developer that's why it's preferable compare to implicit because more control in developers hand. 
     * - Allows you to explicitly specify the desired data type during the operation. 
     * - You use the casting operator, which is represented by parentheses containing the target data type 
     * 
     * Let understand explicit type conversion with help of example: 
     */

     /**
      * Example float to Int datatype * Int to Float datatype Type Conversion 
      */

      int int_value_one = 25; 
      float float_value_two = 35.5; 
      //  perform type conversion with explicit casting operator 
      float conversion_result = int_value_one + int(float_value_two); // Here we explicitly convert 35.5 into int 35 
      cout << "Result: " << conversion_result << endl; 

    /**
     * Example of division 
     */
    int a = 10; 
    int b = 3; 
    
    // float c = a/b; // here int(a/b) always return int type only  
    // cout << c << endl; // Output: 3 
   
    /**
     * ! Understand some conversion concept here:  
     *  int/int => int 
     *  float/int => float 
     *  int/float => float 
     */

     float c = float(a)/b; 
     cout << c << endl; // Output: 3.33333 

    
      /**
       * Double type to int type  
       * 
       */
      double PI = 3.141529265; 
      // Explicit conversion of PI to int
      int intPI = int(PI); 
      cout << intPI << endl;  // Output: 3 

      /**
       * Float to char datatype 
       *  Here one thing to understand that we char doesn't have point precision it stored in integer value only.  
       */

       float point_value = 65.58; 
       char point_value_char = char(point_value); // 65 it stored so 65 ASCII value === A 
       cout << point_value_char << endl; 







    return 0;
}