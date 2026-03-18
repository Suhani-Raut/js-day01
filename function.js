
 function cal(a,b,opr){
    if(opr=="+"){
     console.log("sum:",a+b);
    }
    if(opr=="-"){
     console.log("sub:",a-b);
    }
    if(opr=="*"){
     console.log("mul:",a*b);
    }
    if(opr=="/"){
     console.log("div:",a/b);
    }
    if(opr=="%"){
     console.log("mod:",a%b);
    }
 }
 cal(10,20,'+');
 cal(10,20,'-');
 cal(10,20,'*');
 cal(10,20,'/');
 cal(10,20,'%');