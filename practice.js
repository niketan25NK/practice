var MyFd="Niketan,sujen,Dipen";
console.log(MyFd)

var MyFd="Niketan,Sujen,";
console.log(typeof MyFd)

var num=50;
console.log(typeof num)

var niketan="Iam a Niketan Chakma.Iam 20 years old";
console.log(niketan.toUpperCase())

var niketan="IAM A NIKETAN CHAKMA.IAM 20 YEAR OLD";
console.log(niketan.toLowerCase())

var niketant="Sujen,Dipen,Tupu";
console.log(niketant.split("Sujen,"))

var MyFd="Niketan,Sujen,Parammoy";
console.log(MyFd.indexOf("Niketan"))

var arry=["Tupu","Navagata","Parammoy,"];
console.log(arry[2])
arry[2]="Niketan";
console.log(arry)

arry.push("Shubo");
arry.pop();
arry.shift();
arry.unshift("Amiyo")
console.log(arry)

for(var i=1; i<10; i++){
console.log(i)

}

var a =[0,1,2,3,4,5,6,7,8,9];
for(r=0; r<a.length; r++)
console.log(a[r]);


function Student(name,age){
    this.name=name;
    this.age=age;
     
    this.display=function(){
    console.log(this.name)
    console.log(this.age)
 }

}

var student1=new Student("Niketan",19)
var student2=new Student("Tupu",30)

student1.display();
student2.display();