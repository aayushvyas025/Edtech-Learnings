#include <iostream>
using namespace std;

int main()
{
    /**
     * ? Looping in programming
     *  - When we have to perform repetitive task or operation for a certain condition or duration than it know as looping.
     *  - For perform looping programming language provides different type of loops.
     *  - Loops follows the DRY Principle which means `Don't repeat yourself`
     *
     *  Let understand loops with example:
     */
    /**
     * ?  For loop
     *  - for loop is use for looping in our program and it's entry controlled loop
     *  - for-loop mainly use when we know total level of iteration
     *
     * ? Syntax:
     *   for(looping-variable; looping-condition; update-looping variable) {
     *         logic of for-loop
     *     }
     */

    // for (int numb = 1; numb <= 5; numb++)
    // {
    //     cout << "Printing " << "Aayush Vyas " << numb << " times" << '\n';
    // }

    /**
     * Print number from 1 to 20 with for-loop
     */
    //  cout << "Printing Numbers from 1 to 20" << endl;
    //  for(int numb = 0; numb <= 20; numb++) {
    //     cout << numb << endl;
    //  }

    /**
     * ? Can we run for-loop without loop-variable, loop-condition and update-looping expression
     *  You can run a `for loop` without a loop variable, loop-condition or looping-update expression by leaving all three parts inside the loop  header empty - written as (;;)
     *
     *  In C Style language (such as c, c++, java, and javascript), every expression inside the loop header is optional. when omitted, the loop defaults to an infinite loops meaning you must manually stop inside using a `break` or `return` statement.
     *
     * ? Using Empty Header (;;)
     *  This approach moves the stopping logic into the body of the loop rather than relying on a counter variable.
     *  Let see example of empty header loop
     */

    //   for(;;) {
    //     bool loop_condition;
    //     cout << "Enter 1 for stop the loop or zero for not" << endl;
    //     cin >> loop_condition;
    //      cout << "loop is running" << endl;
    //     if(loop_condition) {
    //         cout << "loop terminated" << endl;
    //         break;
    //     }
    //   }

    /**
     * ? Break and continue keyword  
     *  This two keywords are important to skip any iteration of loop or stop execution of loop 
     *  
     *  break statement: break statement stop the execution and exit out from loop and start execution after that. 
     *  continue statement: continue statement skip or jumps specific iteration of loop 
     * 
     */ 

     /**
      * ? example of break statement: 
      * 
      */ 

      for(int number = 1; number <= 10; number++) {
        if(number == 8) {
            // When iteration 8 will comes or match this situation we have to break this loop execution and start after this loop first line.
            break; 
        }

        cout << number << endl; 
      } 

      /**
       * ? example of continue statement:
       */
      for(int number = 1; number <=10; number++) {
        if(number == 3 || number == 6 || number == 9) {
            // When number = 3 || 6 || 9 than skip that iteration
            continue;
        } 

        cout << number << endl; 
      } 


     /**
      * ? while loop 
      *  - while loop is used when we don't know iteration level and it's also entry controlled loop. 
      * 
      * ? Syntax  
      *  
      *  initialize looping_variable; 
      * 
      *  while(condition) { 
      *    logic of while-loop 
      * 
      *    update looping_variable
      *   }  
      */
     
      /**
       * ? Example of while-loop 
       *  Print numbers from 1 to 20 with while-loop 
       */

       int num = 1; 
       while(num <= 20) {
        cout << num << endl; 
        num++; 
       }

       /**
        * Print number from 20 to 1 with while-loop 
        */

       int number = 20; 
      while(number >= 1) {
          cout << number << endl; 
          number--;
      }

    return 0;
}
