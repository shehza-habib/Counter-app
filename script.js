        let display =document.getElementById("display") 
        let head = document.getElementById("main_head")
        let startbtn =document.getElementById("Incre")
        let stopbtn =document.getElementById("Decre")
        let resetbtn =document.getElementById("Reset")
        let count = 0

        let intervalid ;
    function start(){

        
        intervalid= setInterval(function(){
            count++
            display.innerText = count ;
        } ,300) ;
        
    
    }   
    startbtn.addEventListener("click" ,start)

    function stop(){
        // if(count>0){
        //     count--
        // }
        // else{
        //     count=0
        // }

        clearInterval(intervalid)
    }

    stopbtn.addEventListener("click" , stop)
      
    function reset(){
      
        count=0
     display.innerText = count;
    }

    resetbtn.addEventListener("click" ,reset)
