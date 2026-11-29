#include <iostream>
using namespace std;

int main()
{
    /**
     * ? Print counting from 1 --> 100 with for-loop and while-loop
     */
    //* for-loop
    // for (int numb = 1; numb <= 100; numb++)
    // {
    //     cout << numb << endl;
    // }

    //* while-loop
    // int numb = 1;
    // while (numb <= 100)
    // {
    //     cout << numb << endl;
    //     numb++;
    // }

    /**
     * ? Print counting from 100 --> 1 with for-loop and while-loop
     */

    //* for-loop
    // for(int number = 100; number >= 1; number--) {
    //     cout << number << endl;
    // }

    //* while-loop
    // int num = 100;
    // while(num >= 1) {
    //     cout << num << endl;
    //     num = num - 1;
    // }

    /**
     * ? Print your name 50 times with for-loop and while-loop
     */
    //* for-loop
    //   for(int num = 1; num <= 50; num++) {
    //     cout << "Aayush Vyas" << endl;
    //   }

    //* while-loop
    // int number = 1;
    // while(number <= 50) {
    //  cout << "Aayush Vyas" << endl;
    //  number++;
    // }

    /**
     * ? Print counting from 0 to -10 with for-loop and while loop
     */
    //* while-loop
    // int number = 0;

    // while(number >= -10) {
    //     cout << number << endl;
    //     number = number - 1;
    // }

    //* for-loop
    // for(int number = 0; number >= -10; number--) {
    //     cout << number << endl;
    // }

    /**
     * ? Print table of 7 with for-loop and while-loop
     */

    //* for-loop

    // for (int number = 1; number <= 10; number++)
    // {
    //     cout << "7 X " << number << " = " << (number * 7) << endl;
    // }

    //* while-loop

    // int numb = 1;

    // while (numb <= 10)
    // {
    //     cout << "7 X " << numb << " = " << (numb * 7) << endl;
    //     numb++;
    // }

    /**
     * ? Print Alphabet in Lower case in while loop and for-loop 
     */
    //* for-loop
    //  for(char alphabet = 'a'; alphabet <= 'z'; alphabet++) {
    //     cout << alphabet << endl;
    //  }

    //* while loop 
//     char alphabet = 'a';
//    while(alphabet <= 'z') {
//     cout << alphabet << endl; 
//     alphabet++; 
//     }

/**
 * ? Print Alphabet in Upper case in while and for loop 
 */
//* for-loop 
// for(char alphabet = 'A'; alphabet <= 'Z'; alphabet++){
//     cout << alphabet << endl; 

// }

//* while loop 
char alphabet = 'A'; 

while(alphabet <= 'Z') {
  cout << alphabet << endl; 
  alphabet = alphabet + 1; 
}

    return 0;
}