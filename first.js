let a = prompt("Enter Your Age");
    if(a>=18){
        alert("You Can Drive");
    }
    else{
        alert("You Can't Drive");
        let b= confirm("Would You Like To Enter Again?");
        if(b==true){
            for(let i=0;i<5;i++){
                let newage = prompt("Enter Your Age")
                if(newage>=18){
                    alert("You Can Drive")
                    break;
                }else{
                    alert("You Cant Drive")
                }
            }
            }
        }