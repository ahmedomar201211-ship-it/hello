let btn=document.createElement("button")
document.body.appendChild(btn)
let button=document.createTextNode("Click here")
btn.appendChild(button)
btn.style.marginBottom="40px"
 btn.style.background="black"
    btn.style.color="white"
    btn.style.height="50px"
    btn.style.width="70px"
    btn.style.borderRadius="50px"
    
let container=document.createElement("div")
document.body.appendChild(container)
function hello(){

    let card=document.createElement("div")
    let title=document.createElement("h1")
    let Name=document.createElement("h2")
    let img =document.createElement("img")
    
                  img.src='images.jpg'
    
    let text=document.createTextNode("LAMBORGINI")
    let Text=document.createTextNode("20,000")
    
    card.appendChild(title)
    card.appendChild(Name)
    card.appendChild(img)
    title.appendChild(text)
    Name.appendChild(Text)
    container.appendChild(card)
    card.style.display="inline-block"
    card .style.marginLeft="30px"
    card.style.borderRadius="40px"
    card .style.background="black"
    card.style.color="white"
    img.style.borderRadius="50px"
    img.style.borderColor="white"
    card.style.marginBottom="20px"
    
    card.style.paddingRight="20px"
    
    card.style.paddingLeft="20px"
    card.style.paddingBottom="20px"
    
   
    

    
    

}    
btn.addEventListener('click',function(){
hello()
})
