#include <iostream>
using namespace std;

/**
 * Function with divisoin method which convert decimal to binary number.
 */

int decimalToBinaryValue(int num)
{
    int binary = 0;
    int place = 1;
    while (num > 0)
    {
        int remainder = num % 2;
        binary = binary + (remainder * place);
        place = place * 10;
        num = num / 2; 
    }
    return binary;
}

int main()
{
    int binaryResult = decimalToBinaryValue(20);
    cout << binaryResult << endl;
    return 0;
}