function finishHW(subject , callback){
    console.log("I have finished my " + subject + " homework");
    callback();
}

function play(){
    console.log("Now I will play");
    
}

finishHW("math",play);