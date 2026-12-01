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
     *  When you place `cout` or `cin` inside an `if` conditional statement in C++. The statement executes it's input/output operation first, and then the stream object converts to boolean `true` and `false` based on whether the operation succeeded.
     */

    /**
     * ? Using `cin` inside an `if` statement
     *  Putting `cin` inside an if statement is a very common C++ idiom for input validation.
     *
     *  - Execution: It pauses and waits for user input.
     *
     *  - Evaluation: The `>>` operator returns the `cin` stream object. If the input matches the expected variable type, the stream remains in a good state and evaluates to true. If the user enters invalid data (e.g., typing letters into int variable) or triggers End-of-file (EOF), the stream enters a fail state and evaluates to `false.`
     */
    // int user_input;

    // if (cin >> user_input)
    // {
    //     cout << "Something" << endl;
    // }

    /**
     * ? Using `cout` inside an `if` statement
     *  When you write if(cout << "Hello"), two things happens:
     *
     *   - Execution: it prints "Hello" to the console.
     *
     *   - Evaluation: The `<<` operator returns a reference to the `cout` stream object. Inside a condition, C++ checks the stream's state (via explicit operator bool()). Unless the output stream has critical failure (like a broken pipe or disk full), it evaluates to `true`, so if block runs.
     */

    // if(cout << "Hello") {
    //     cout << " World" << endl;
    // }

    /**
     * ? Switch and break with do-while loop
     */

    // int number = 1;

    // do
    // {
    //     if (number == 50)
    //     {
    //         break;
    //     };

    //     if (number % 2 == 0)
    //     {
    //         number = number + 1;
    //         continue;
    //     }

    //     cout << number << endl;
    //     number = number + 1;

    // } while (number <= 100);

    /**
     * ? Nested Loops
     *  When we implement loops inside loop than it's know as Nested Loops mainly we use for pattern printing and for matrix
     */

    /**
     * Example One
     */

    for (int row = 1; row <= 4; row = row + 1)
    {
        // this inner-loop depend on outer-loop
        for (int col = 1; col <= row; col = col + 1)
        {
            cout << col << " ";
        }
        cout << endl;
    }

    /**
     * Example Two: Nested Loop 
     */

    for (int row = 1; row <= 6; row = row + 1)
    {

        for (int col = 1; col <= 6; col = col + 1)
        {
            cout << col << " ";
        }
        cout << endl;
    } 

    /**
     * Example Three: Nested Loop 
     */

     for(int row =1; row <= 10; row = row + 1) {
        for(int col = 1; col <=10; col = col +1) {
            cout << row << col << " "; 
        } 
        cout << endl; 
     } 

     /**
      * Example Four: Nested Loop 
      */

      for(int row = 1; row <= 5; row = row + 1) {
        for(int col = 1; col <= 5; col = col + 1) {
            cout << row * col << " ";
        }
        cout << endl; 
      } 

    return 0;
}