#include <iostream>

float distance(float time,float height)
{
    float s{};
    float g{9.8};

    s=g*time*time/2;

    if(s>0)
    {
        return height -s;

    }
    else
    {
        return 0;

    }
    


}


int main()
{
    std::cout <<"enter the height of tower in meter";
    float height {};
    std::cin >>height;

    

    std::cout <<"the height at 0 sec is" <<distance(0,height) << '\n';
    std::cout <<"the height at 1 sec is" <<distance(1,height) << '\n';
    std::cout <<"the height at 2 sec is" <<distance(2,height) << '\n';
    std::cout <<"the height at 3 sec is" <<distance(3,height) << '\n';
    std::cout <<"the height at 4 sec is" <<distance(4,height) << '\n';
    std::cout <<"the height at 5 sec is" <<distance(5,height) << '\n';

    return 0;



}