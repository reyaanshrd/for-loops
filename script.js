for (let i = 10; i >= 0; i=i-1) {
    console.log(i);  
}
var fruit = "apple"
var text = ""
for (var x of fruit) {
    text = x
    console.log(text)
}
for (let n = 1500; n<=2700; n++) {
    if (n % 7 == 0  && n % 5 == 0) {
        console.log(n)
        
    }
    
}
for (let a = 100; a <= 400; a=a+1) {
    s=a.toString()
    if ((parseInt(s[0])%2==0) && (parseInt(s[1])%2==0) && (parseInt(s[2])%2==0)){
        console.log(s)
    }   
}