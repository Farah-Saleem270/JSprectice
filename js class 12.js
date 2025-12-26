//fetch API  // application programming interface

const URL = "https://catfact.ninja/facts?limit=10";

const getFacts = async () => {
    console.log("geting data.........");
    let response = await fetch(URL);
    console.log(response);//JSON format
    let data = await response.json();
    console.log(data);
}
