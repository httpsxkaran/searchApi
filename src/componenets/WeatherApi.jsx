import React, { useState } from 'react'

function WeatherApi() {
    const [data, setData] = useState(null);
    const [search, setSearch] = useState("");
    const API_KEY = "7300bf62711c45b49e0145036251609";
    async function Weather() {
         let api = await fetch(`https://api.weatherapi.com/v1/current.json?key=${API_KEY}&q=${search}`);
         let data1 = await api.json();
         setData(data1);
    }  
    console.log(data);
    return (
    <div>
            <input placeholder='Search your city' className='border-white bg-gray-700 h-12 rounded-2xl text-white px-1' value = {search} onChange={(e)=>setSearch(e.target.value.toLowerCase())}></input>
            <button className='h-12 w-30 rounded-2xl bg-blue-600 text-white border-white' onClick={()=>Weather()}>Search</button>
            {console.log(data)}
            
            { data && 
                     <div>
                        <h1>{data.location.name}</h1>
                    </div>
                
                
            }
        
            
    </div>
  )
}

export default WeatherApi