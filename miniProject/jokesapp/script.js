async function getnewjoke() {
    try{
        const responce = await fetch("https://v2.jokeapi.dev/joke/Any?blacklistFlags=sexist,explicit&type=twopart",

        );
        const data =await responce.json();
        document.getElementById("setup").innerText =data.setup;
         document.getElementById("delivery").innerText =data.delivery;
    }
    catch(e){
        console.log(e.massage);

    }
    finally{
        console.log("API calling done");
    }
    
}