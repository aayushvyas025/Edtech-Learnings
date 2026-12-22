#include <iostream>
#include <math.h>
using namespace std;

/**
 * ? Function with divisoin method which convert decimal to binary number.
 *  This division method state that:
 *   - Divide the  number with 2 upto Quotient become 0.
 *   - Than remainder read from last to start
 *
 */

// int decimalToBinaryValue(int num)
// {
//     int binary = 0;
//     int place = 1;
//     while (num > 0)
//     {
//         int remainder = num % 2;
//         binary = binary + (remainder * place);
//         place = place * 10;
//         num = num / 2;
//     }
//     return binary;
// }

/**
 * ? Function with bitwise method which convert decimal to binary number.
 *  This bitwise method state that:
 *  - Obtain bit with bitwise AND operation (e.g. N & 1).
 *  - Right Shift N by 1 (N=N>>1)
 *  - Repeat above steps till N>0
 *  - Reverse the bits so obtained.
 *
 */

// int decimalToBinaryBitwiseMethod(int num)
// {
//     int binary = 0;
//     int place = 1;
//     while (num > 0)
//     {
//         int bit = num & 1;
//         binary = binary + (bit * place);
//         place = place * 10;
//         num = num >> 1;
//     }

//     return binary;
// }

/**
 * ? Function which convert binary to decimal number
 */

int binaryToDecimalNumber(int binary)
{
    int decimal = 0;
    int place = 0;
    while (binary)
    {
        int bit = binary % 10;
        decimal = (bit * pow(2, place)) + decimal;
        place++;
        binary /= 10;
    }

    return decimal;
}

int main()
{
    // int binaryResult = decimalToBinaryValue(20);
    // cout << binaryResult << endl;
    // int binaryResult = decimalToBinaryBitwiseMethod(100);
    // cout << binaryResult << endl;

    int decimalNumber = binaryToDecimalNumber(101001);
    cout << decimalNumber << endl; 

    /**
     * ? Assignment Finding the Binary to Decimal Number with bitwise operator
     */

    return 0;
}