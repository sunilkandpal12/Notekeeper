#include<iostream>
using namespace std;
int main (){
    int swap[6]= [21,12,32,43,54,76];
    swapalternate(swap ,6);
    printarr(swap ,6);

}
void swapalternate(int arr[],int size ){
   for(int i =0;i<size;i+=2){
       if (i+1<size){
       swap(arr[i],arr[i+1]);
       }
    }
}
void printarr(int arr[],int n){
    for (int i=0;i<n;i++){
        cout << arr[i]<<" ";
    }
}

