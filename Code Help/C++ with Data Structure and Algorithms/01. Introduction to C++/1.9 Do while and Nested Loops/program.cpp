#include <iostream>
using namespace std;

int main()
{
    /**
     * ? do-while loop
     *  - do while loop is exit control loop and which default iterate one time if the condition fails or succeed.
     *
     *  ? Syntax
     *   looping-variable initialization
     *
     *   do {
     *        logic of do-while loop;
     *         update looping-variable
     *     } while(condition)
     */

    /**
     * ? Code Example:
     * Print number 1 to 100 with do-while loop.
     */

    // int number = 1;

    // do
    // {
    //     cout << "Print number " << number << endl;
    //     number++;
    // } while (number <= 100);

    /**
     * Print number 100 to 1 with do-while loop
     */

    // int number_one = 100;

    // do
    // {
    //     cout << number_one << endl;
    //     number_one--;
    // } while (number_one >= 1);

    /**
     * ? Default Iteration of do-while loop
     */
    // int number_one = 1;

    // do {
    //     cout << number_one << endl;
    //     number_one++;
    // }while(number_one >= 5); // Here conditions failed

    /**
     * ? Print name 20 times
     */
    // int count = 20;
    // int num = 1;

    // do {
    //     cout <<"Print " << num << " times Aayush Vyas" << endl;
    //     num++;
    // }while(num <= count);

    /**
     * What happen when we semi-colon after for-loop for(int i = 0; i <= 5; i++); makes that semi-colon an empty statement (the loop's entire body). The Loop still runs from i=0 until i = 6, doing nothing on each step.
     */

    for (int i = 0; i <= 5; i++)
        ;

    /**
     * ? What happens during execution
     *  - Empty loop body: Each iteration executes ; (no operation) and increments i.
     *  -  Loop finishes at i =6 : it stops when i <= 5; becomes false (i becomes 0).
     *  - Following code run once: Any statement or {...} block after; is separate from the loop and executes only after the loop ends.
     *
     */

    /**
     * ? What happens when we print cout & cin methods in if conditional statement
     */
    // char my_letter;

    // if (cin >> my_letter)
    // {
    //     cout << "Something" << endl;
    // }

    // if(cout << "Printing") {
    //     cout << "Printing Hello World" << endl; 
    // }
    return 0;
}