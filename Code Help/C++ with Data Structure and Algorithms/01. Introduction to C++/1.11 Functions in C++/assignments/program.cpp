#include <iostream>
#include <math.h>

using namespace std;

/**
 * Assignment one:  Write a function to print counting from 1 to 100
 */
void printCounting()
{
    for (int num = 1; num <= 100; num++)
    {
        cout << "Number: " << num << endl;
    }
}

/**
 * Assignment two: Write a function to find simple interest
 */

int findSimpleInterest(int principle, int rateOfInterest, int time)
{
    int simpleInterest = (principle * rateOfInterest * time) / 100;
    return simpleInterest;
}

/**
 * Assignment three: Write a function to print prime number from 1 to 100
 */

void printPrimeNumber()
{
    cout << "Prime numbers between 1 and 100: " << endl;
    for (int num = 2; num <= 100; num++)
    {
        bool isPrime = true;

        for (int i = 2; i < num; i++)
        {
            if (num % i == 0)
            {
                isPrime = false;
                break;
            }
        }

        if (isPrime)
        {
            cout << num << " ";
        }
    }
    cout << endl;
};

/**
 * Assignment Four:  Write a function check whether some is eligible for voting or not.
 *
 */

void checkVoteEligibility(int age)
{
    if (age >= 18)
    {
        cout << "Eligible for voting" << endl;
    }
    else
    {
        cout << "Not Eligible for voting" << endl;
    }
}

/**
 * Assignment Five:  Write a SIP calculator using function's concepts
 */

double calculateSIP(double p, double n, double i)
{
    double futureValue = p * ((pow(1 + i, n) - 1) / i) * (i + 1);

    return futureValue;
}

int main()
{
    // first func calling
    printCounting();
    // second func calling
    int simpleInterestResult = findSimpleInterest(10000, 10, 2);
    cout << "Simple Interest: " << simpleInterestResult << endl; // Output: 2000
    // third func calling
    printPrimeNumber();
    // fourth func calling
    checkVoteEligibility(27);
    // fifth func calling
    double result = calculateSIP(5000.0, 12.0, 10);
    cout << result << endl;

    return 0;
}