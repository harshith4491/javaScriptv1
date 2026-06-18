const getImage=async() => {
    let image=document.getElementById("display")
    try{
        const res=await fetch('https://dog.ceo/api/breeds/image/random')
        const data=await res.json()

        image.src=data.message
    }
    catch(err)
    {
        console.log(err.name)
    }
}