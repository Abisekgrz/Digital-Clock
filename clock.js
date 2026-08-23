const hours=document.querySelector("#hrs");
const minutes=document.querySelector("#mins");
const seconds=document.querySelector("#sec")


updateTime = () =>{
    const time=new Date()

hours.textContent=String(time.getHours()).padStart(2, "0")
minutes.textContent=String(time.getMinutes()).padStart(2, "0")
seconds.textContent=String(time.getSeconds()).padStart(2, "0")
}

setInterval(updateTime , 1000);