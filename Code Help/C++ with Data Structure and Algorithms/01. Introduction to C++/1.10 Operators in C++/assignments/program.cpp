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
       *  
       */
    
    return 0;
}