#include <iostream>
using namespace std;

void printCounting()
{
    for (int num = 0; num <= 5; num++)
    {
        cout << num << endl;
    }
}

/**
 * ? Let understand Function anatomy with detail
 * Function is the reusable single unit which work as wrapper to group of code which takes input process them and generate result.
 * This function have two components
 *  First is function Declaration: Where we declare the function body
 *
 *  ? Syntax function declaration:
 *   <return-datatype> <identifier/function-name>() {
 *        logic of specific task to execute  which written in this function body
 *      return <datatype>
 *    }
 */

void printUserName()
{
    string username;
    cout << "Enter your name" << endl;
    getline(cin, username);

    cout << "Username is " << username << endl;
}

/**
 * Now we have to print user name n times than what we do ?
 * ? Function with argument and parameters
 *  We have two special features in function to pass data and hold data like variables in function which know as parameters and arguments.
 *  parameters: parameters are the placeholder which replace with data or local variable which hold the data when we pass through function calling.
 *  arguments: arguments are the real data or value which we pass in function when the time of function calling.
 *
 *  Let understand with code example:
 */

//  void printUserNameNTimes(int n) {
//   string username;
//    cout << "Enter your name" << endl;
//     getline(cin, username);
//   for(int i = 0; i < n; i++) {
//         cout << username << endl;
//     }
//  }

/**
 * ? Example of function declaration
 *  Here in function declaration we declare function signature not whole body so we can declare function body after int main
 */

void printUserNameNTimes(int n);

/**
 * In above function we are return nothing that's why using void datatype which means null or empty
 */

/**
 * ? Function returns data also but not mandatory
 *  Let return sum of two numbers through function addTwoNumbers
 */
int addTwoNumbers(int a, int b)
{
    int sum = a + b;
    return sum;
}

int main()
{
    /**
     * ? Functions in C++
     *  In programming a function is mechanism to group of code into a single unit. It can take input process them, and result. Function help in organising code, making it more readable and maintable.
     *
     * ? Syntax of function:
     *  Function mainly have two main components:
     *   - Function definition: Where we define our function body
     *   datatype <identifier/name>() {
     *       body of function where we write logic to perform specific task.
     *      }
     *  ? We create `function` and  represent function with parentheses `()`
     *  ? Here datatype is return type what data we are return from function
     *  ? This return type both void or non-void type like int, float, double, bool, char etc.
     *   - Function Calling: Where we call our function to execute without calling our function doesn't execute.
     *   identifier/function-name() --> that's how we call function for execution
     */

    /**
     * First we create code without function than understand why we need it.
     *  Let's we have to write set of code in sequential manner
     *   - First print numbers from 1 to 10
     *   - Second print your name 5 times.
     *   - Third Print again numbers from 1 to 20
     *   - Fourth Print your name 10 times.
     */

    // for (int num = 1; num <= 10; num++)
    // {
    //     cout << num << endl;
    // }

    // for (int iteration = 1; iteration <= 5; iteration++)
    // {
    //     cout << "Aayush Vyas" << endl;
    // }

    // for (int num = 1; num <= 20; num++)
    // {
    //     cout << num << endl;
    // }

    // for (int iteration = 1; iteration <= 10; iteration++)
    // {
    //     cout << "Aayush Vyas" << endl;
    // }
    /**
     * In above set of code we are repeat the task so with that the code becomes
     *  - unnecessarily heavier code not good for readability
     *  - Become code buggy and difficult to maintain.
     */

    /**
     * ? Let's create above code with function
     *  - Which provide reusability by calling function by following DRY Principle
     */

    printCounting(); // calling the function
    /**
     * ! In C++ we can't define function in `int main which doesn't allow for nested function`
     */

    // printUserName();

    printUserNameNTimes(10);
    // Now when we are returning than we have to save value in variable
    int sum_result = addTwoNumbers(55, 45);
    cout << "Sum of two numbers: " << sum_result << endl;
    return 0;
}

/**
 * ? What happens when we declare function after int main func
 *
 */

void printUserNameNTimes(int n)
{
    string username;
    cout << "Enter your name" << endl;
    getline(cin, username);
    for (int i = 0; i < n; i++)
    {
        cout << username << endl;
    }
}

/**
 * It give error that printUserNameNTimes in not defined in this scope
 * ! So here order matters we don't declare whole function after int main but we have technique to solve this error.
 * So here solution is in above int main just define the function declaration like this not fully body
 */