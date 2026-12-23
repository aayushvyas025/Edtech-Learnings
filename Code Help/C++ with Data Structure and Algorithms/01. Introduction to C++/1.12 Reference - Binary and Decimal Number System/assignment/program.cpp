#include <iostream>
using namespace std;

/**
 * ? Bitwise Method of Binary to Decimal Method:
 *  Steps to find Binary to Decimal Conversion
 * First find bit by binary % 10;
 *  decimal = decimal + (bit << 1) left-shift by 1
 *  binary /= 10;
 */

int binaryToDecimalNumber(int binary)
{
    int decimal = 0;
    int place = 0;

    while (binary > 0)
    {
        int bit = binary % 10;

        decimal = decimal + (bit << place);

        place++;

        binary /= 10;
    }

    return decimal;
}

int main()
{
 int decimalVal = binaryToDecimalNumber(10100); 
 cout << decimalVal << endl; 
    return 0;
}