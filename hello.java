#include<iostream>
using namespace std;
int main (){
    int swap[6]= [21,12,32,43,54,76];
    swapalternate(swap ,6);
    printarr(swap ,6);

}
swapalternate(int arr[],int size ){
   for(int i =0;i<size;i+2){
       if (arr+1<size){
       swap(arr[i],arr[i+1]);
       }
    }
}
printarr(int arr[],int size){
    for (i=0;i<size;i++){
        cout << arr[i]<<" ";
    }
}

