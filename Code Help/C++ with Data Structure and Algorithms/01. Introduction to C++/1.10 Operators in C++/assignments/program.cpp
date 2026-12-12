#include <iostream>

using namespace std;

int main()
{
    /**
     * ? Assignment
     *   - Bitwise operator works on which datatype ?
     *   - We can use modulus operator on Float
     *   - Understand conversion of:
     *      -- decimal to binary
     *      -- binary to decimal
     *   - Type-casting in C++
     */

    /** 1. Bitwise operator works on which datatype
     *  - In C++, Binary operators  work with almost all primitive (built-in) data types, as well as pointers and user-defined datatypes (through operator overloading), though the exact supported types depend on the specific operator category.
     *  - Because a "binary operator" simply means any operator that takes two operands (e.g., a+b), the allowed data types depend on what operations you are performing:
     *
     *  1.1 Built-in (primitive) data types:
     *    Different groups of binary operators restrict which primitive types you can use:
     *
     *  Operator Category | Examples      | Supported Data types | Restrictions/Notes
     * ___________________|_______________|______________________|____________________________________________________________
     *  Arithmetic opr    | +, -, *, /    | int, float, double,  | Work on all numeric and character types (characters us their
     *___________________|________________|______________________|_ ASCII value).______________________________________________
     * Modulus opr       | %              | int, char, bool      | Does not work with float/ double.
     *___________________|________________|_(integral values)____|______________________________________________________________
     * Relational  &     | ==, !, <, >,   | int, float, double,  | Compares values and returns a bool (true & false)
     *_Equality__________|___<=, >=_______|______________________|_______________________________________________________
     * Logical opr       | &&, ||, and !  | bool (or any type    | Numbers (0 = false and non-zero = true) and pointers
     *                   |                | convertible tobool)  | (nullptr= false) are implicitly converted.
     * __________________|________________|______________________|_______________________________________________________
     *  Bitwise          | &, |, ^, <<, & | int, char, and bool  | Doesn't supported  float and double
     *  operator         | << & >>        | (Integral types only)|
     * __________________|________________|______________________|______________________________________________________
     * Assignment opr    | =, +=, -=      | All primitive types &| Left operand must be a modifiable variable ()
     *
     * ! Note: When you mix different numeric types like `int + double`, C++ automatically promotes the smaller type to the larger type before executing the operator.
     *
     *  1.2 Pointers:
     *   - Certain binary operators work directly with memory addressess (pointers):
     *   - Arithmetic (+, -): You can add/subtract an integer to a pointer (ptr+2) or subtract two pointers of the same type (ptr1-ptr2).
     *   - Relational (==, !=, <. >): You can compare two operators to see if they point to the same memory location or check their relatives position to an array.
     *
     *  1.3 User Defined Data Types (class, struct and enum):
     *  By default, C++ does not know how to use operators like `+` or `==` on custom objects (except  = for basic copying). However, you can make binary operators work with any class or struct using Operator Overloading.
     *
     * For example, standard library types like std::string overloaded the + operator so you can concatenate string (str1 + str2).
     *
     * Even thought `float` and `double` are stored in 0s and 1s (binary) in memory, bitwise operations (&, |, ^, <<, >>) do not work on them because their bits in scientific notation parts rather than a direct binary number
     *
     * How Integer vs. Float Store Binary:
     *  - Integers (int, char): Every bit represents a direct power  of 2 (1, 2, 4, 8, 16...). Shifting bits left (<<1) neatly multiples the number by 2, and masking bits (&) cleanly checks alters the powers of 2.
     * - Floating point (float, double): C++ uses the IEEE 754 standard, which splits bits into three separate compartments (similar like to scientific notation 1.5 X 10^3)
     *  1. Sign Bit: Determines positive (0) and negative(1)
     *  2. Exponent bits (8 or 11 bits): Stores the power of 2 (how far to move the decimal point).
     *  3. Mantissa/ Fraction bits (23 bits vs 52 bits): Stores actual significant digits.
     *
     * Why Bitwise Operators Break on Floats
     *  Because the bits are divided into comparents, raw bit manipulation corrupts the Math:
     *   - If you shift a `float` left (<< 1), a bit from the mantissa gets pushed into the Exponent, and a bit from the Exponent gets pushed into the Sign bit.
     *  - Instead of multiplying by 2, a single bit-shift could randomly flip a positive number to negative number or change its magnitude by billions. Because this has no logical mathematical meaning, the C++ compile forbids it.
     *
     */

    /**
     * 2. We can use modulus arithmetic operator on Float and Double Datatype
     *   We can't use modulus operator on point float or double value because:
     *   - The `%` modulus operator is designed specially for integer division remainder (e.g., 7 % 2 = 2 with a remainder 1).
     *   - Floating-point division doesn't stop at whole numbers - it keeps dividing into decimal (7.0 /3.0 = 2.33333....)
     *   - Furthermore, Floating-point numbers have slightly precision inaccuracies in binary (e.g. 0.1 can't be represented  cleanly in base 2), which makes exact remainder math unreliable
     *
     * ! Note: If you actually need a decimal remainder in C++, you have to use the <cmath> library function std::fmod(a, b) instead of %.
     */

    /**
     * 3. Number System Conversion:
     *    - Decimal to Binary Number Conversion
     *    - Binary to Decimal Number Conversion
     *
     *  Introduction to Number System:
     *   Number system represents the quantity through a set of numbers
     *   For example:
     *    -- John have 100$ in his pocket `Here 100$ represent the total number of dollars'
     *    -- There are 6 balls in the box `Here 6 balls represent the quantity of balls'
     *
     *  Basic Different types of Number System:
     *   1. Decimal Number System:
     *    Decimal number system is the main system which we represent in mathematics which range between from 0 to 9 and having base 10.
     *  2. Binary Number System:
     *   Binary Number System mainly use to perform operation with machine and this system have only 2 numbers 0 and 1 and having base 2
     *  3. Octal Number System:
     *  Octal number system have 8 numbers which range from  0 - 7 and base 8
     *  4. Hexa-decimal Number System:
     *  Hexadecimal number system have 16 numbers which range from 0-15 for first 10 numbers we used 0 -9 and 11 - 15 is A -F and having base16.
     *
     *  Conversion of Number System:
     *   1. Decimal Number to Binary Number Conversion:
     *    Let understand how we convert decimal to binary with example
     *     (158)10 to ()2
     *
     *  Sol: As we know decimal number have 10 base and binary have 2 so we have to divide 158 with 2
     *
     *    2| 158      ^
     *    2| 79   0   |
     *    2| 39   1   |   Now Read This remainder from bottom to Top which is binary equivalent of (158)10
     *    2| 19   1   |    10011110
     *    2| 9    1   |
     *    2| 4    1   |
     *    2| 2    0   |
     *    2| 1    0   |
     *     | 0    1   |
     *
     *   (25)10 to ()2
     *
     *    2|25
     *    2|12  1    (11001)2 = (25)10
     *    2|6   0
     *    2|3   0
     *    2|1   1
     *     |0   1
     *
     *  2. Convert Binary to Decimal Conversation
     *    First understand how we represent decimal number
     *     (625)10 = 6 x 100 (10^2) + 2 x 10 (10^1) + 5 X 1 (10^0)
     *     Here we first arrange number in position base than multiple with 10 the power n (10^n) here n is position base than do sum of all.
     *
     *  Now convert binary to decimal number
     *   (1001110001)2 = ()10
     *
     *   Binary Number : 1   0    0    1  1    1   0   0   0  1
     *   Bit Position : 512 256  128  64  32  16  8    4   2  1
     *
     *  (1001110001)2 = 1 x 2^9 + 0 X  2^8 + 0 X 2^7 + 1 X 2^6 + 1 X 2^5 + 1 X 2^4 + 0 X 2^3 + 0 X 2^2 + 2 X 2^1 + 1 X 2^0 
     *                = 2^9 + 0 + 0 + 2^6 + 2^5 + 2^4 + 0 + 0 + 2 + 1 
     *                = 512 + 64 + 32 + 16 + 2 + 1 
     *                = 625   
     * 
     *  (110011)2 = ()10 
     *   
     *  Binary Number:  1  1  0  0  1  1  
     *  Bit Position : 32 16  8  4  2  1 
     * 
     *  (110011)2 = 1 X 2^5 + 1 X 2^4  + 0 X 2^3 + 0 X 2^2 +  1 X 2^1 + 1 X 2^0 
     *            = 2^5 + 2^4 + 0 + 0 + 2 + 1 
     *            = 32  + 16 + 2 + 1 
     *            = 51    
     */ 

     /**
      * Typecasting in C++ 
      *  
      *  What is Typecasting ? 
      *   Type casting means converting a value from one data type into another data type. 
      * 
      *  For example: converting int datatype int float datatype 
      */ 
     int num = 25; 
      float result = (float)num; 
     cout << result << endl;  // Output: 25 
    
     /**
      * Here: 
      *  - num is an integer 
      *  - (float)num converts the integer into a float. 
      *  - result stores the converted value. 
      * 
      * There are majorly two types of type conversion in C++ 
      */

      /**
       * Types of Type Conversion 
       *  - Implicit Casting (automatic conversion) 
       *  - Explicit Casting (Manual conversion) 
       * 
       *  A. Implicit Type Casting (Automatically): 
       *  When the compiler automatically converts one datatype into another datatype without requiring the programmer to explicitly specify the conversion. 
       *   Let understand with example:  
       */
      int numOne = 30; 
      // Convert into char datatype as we know internally char datatype is associated with intergers (ASCII value) 
      char intChar = numOne; 
      cout << intChar << endl; // Output: Empty String '' 

      // Let's change the value of numOne 
      numOne = 66; 
     intChar = numOne; 
     cout << intChar << endl; // Output: 'B' 
 
     // Convert into bool type 
     bool intBool = numOne; 
     cout << intBool << endl; // Output: 1  means true 

     // let's change value to 30 which is empty string in char type 
     numOne = 30;
      intBool = numOne; 
      cout << intBool << endl;  // Output: 1 means true 

      /**
       * Explicit Type Casting: 
       *  When the programmer manually converts one data type into another. 
       * 
       * Let understand with example:  
       */
      float pointValue = 69.22; 

      // Let convert float value into int value with explicit type 
      int intValue = (int)pointValue; 
      cout << intValue << endl;  // Output: 69 
     
      // Here decimal value is discarded or trim-off not rounded off 

      /**
       * Now convert this int value into char type to see which character associated with this int value
       */
      char intCharacter = (char)intValue; 
      cout << intCharacter << endl; // Output: E 

     //! Note: For Type-casting always use explicit because type-casting more in developers hand rather than machine controller so it's best practice. 

      
    return 0;
}