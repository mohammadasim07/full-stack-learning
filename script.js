document.getElementById("buttonHighlight").addEventListener("click", function () {
    
     let selection = window.getSelection();
     if(selection.rangeCount > 0){
         let range = selection.getRangeAt(0);
         console.log(range);
         let span = document.createElement("car");
        span.style.backgroundColor = "yellow";

        range.surroundContents(span);
    }
});

document.getElementById("changeName").addEventListener('click',function(){
    document.getElementById("car2").innerText="i know my name";
  
});