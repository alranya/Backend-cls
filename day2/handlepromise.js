function getName() {
    return  new Promise((resolve,reject)=>{

        setTimeout(() => {
            resolve('Krishna');
        }, 2000);

    
    })}

      async function displayName(){
        const name= await  getName()
        console.log(name);
     }

     displayName()