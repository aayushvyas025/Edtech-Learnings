#include <iostream>
using namespace std;

int main()
{
    /**
     * ? Ternary operator
     *   - Ternary operator is shorthand utility method to perform conditionals in one line.
     *   - Here ternary operator have two important component first is ? `exclamation mark` when our condition becomes true than that block executed or if the ternary operator condition fails than after : `colon` block executed
     *  - mainly use for single conditional base scenario not recommended for
     *
     * ? Syntax:
     *  condition ? logic when condition true : logic when condition fails
     * We understand like this  if-statement              else statement
     */
    int user_age;
    cout << "Enter your Age: " << endl;
    cin >> user_age;

    (user_age >= 18) ? cout << "You are eligible for cast vote" << endl : cout << "You are not eligible for voting" << endl;

    bool employed;

    cout << "Are you employed or not" << endl;
    cin >> boolalpha >> employed;

    employed ? cout << "User is employed" << endl : cout << "User is not employed" << endl;

    return 0;
}