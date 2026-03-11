const apiUrl="https://api.openweathermap.org/data/2.5/weather?"
const apiKey="48e5db452bf17d2d4ec6eb3375282753"
const searchBox=document.querySelector(".search input")
const searchBtn=document.querySelector(".search button")
const weatherImg=document.querySelector(".cl-img")
 

async function checkWeather(city) {
    const response=await fetch(apiUrl+"q="+city+"&units=metric"+`&appid=${apiKey}`)
    
    const data=await response.json();
     console.log(data)
     document.querySelector(".city").innerHTML=data.name;
     document.querySelector(".temp").innerHTML=Math.round(data.main.temp)+"°C";
     document.querySelector(".humidity").innerHTML=data.main.humidity+"%";
     document.querySelector(".wind").innerHTML=data.wind.speed+"km/hr";
    if(data.weather[0].main == "Clouds"){
      weatherImg.src="images/cloud.png"
      }
    else if(data.weather[0].main == "Clear"){
        weatherImg.src="images/clear.png"
        }
    else if(data.weather[0].main == "Snow"){
            weatherImg.src="images/snow.png"
            }
    else if(data.weather[0].main == "Rain"){
                weatherImg.src="images/rain.png"
                }
    else if(data.weather[0].main == "Mist"){
                    weatherImg.src="images/mist.png"
                    }
    else if(data.weather[0].main == "Drizzle")
                    {
                    weatherImg.src="images/drizzle.png"}
                
                    
    }

searchBtn.addEventListener("click",()=>{
       checkWeather(searchBox.value)
})



const mypromise=new Promise((resolve,reject)=>{
       
  setTimeout(()=> {
  resolve="REsolved"
       console.log(resolve)},2000)
      })
      mypromise.then(()=>{
        console.log(result)
      })