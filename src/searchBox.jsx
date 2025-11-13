import TextField from '@mui/material/TextField';
import Button from '@mui/material/Button';
import CircularProgress from '@mui/material/CircularProgress';
import Alert from '@mui/material/Alert';
import './SearchBox.css';
import { useState, useEffect } from 'react';

export default function SearchBox({updateInfo}){
     let[city,setCity]=useState("");
     let [error,setError]=useState(false);
     let [loading,setLoading]=useState(false);
     let [isFocused, setIsFocused] = useState(false);
    const API_URL = import.meta.env.VITE_API_URL;
    const API_KEY = import.meta.env.VITE_API_KEY;

    // Add ripple effect on search
    useEffect(() => {
        const button = document.querySelector('.search-btn');
        if (button) {
            const handleClick = (e) => {
                const ripple = document.createElement('span');
                const rect = button.getBoundingClientRect();
                const size = Math.max(rect.width, rect.height);
                const x = e.clientX - rect.left - size / 2;
                const y = e.clientY - rect.top - size / 2;
                
                ripple.style.width = ripple.style.height = size + 'px';
                ripple.style.left = x + 'px';
                ripple.style.top = y + 'px';
                ripple.className = 'ripple';
                
                button.appendChild(ripple);
                setTimeout(() => ripple.remove(), 600);
            };
        }
    }, []);

    let getWeatherInfo = async(cityName)=>{
        try{
        let response = await fetch(`${API_URL}?q=${cityName}&appid=${API_KEY}&units=metric`);
        let jsonResponse = await response.json();
        let result = {
            city:cityName,
            temp:jsonResponse.main.temp,
            tempMin:jsonResponse.main.temp_min,
            tempMax:jsonResponse.main.temp_max,
            humidity:jsonResponse.main.humidity,
            feelsLike:jsonResponse.main.feels_like,
            weather:jsonResponse.weather[0].description,
        }
        console.log(result);
        return result;
    }catch(err){
        throw err;
    }
    }
   

    let handleChange= (evt)=>{
        setCity(evt.target.value)
    }

    let handleSubmit = async (evt)=> {
        try{
            evt.preventDefault();
            setError(false);
            setLoading(true);
            let newInfo = await getWeatherInfo(city);
            updateInfo(newInfo);
            setCity("");
            setLoading(false);
        }catch(err){
            setError(true);
            setLoading(false);
        }
    };

    return(
        <div className='SearchBox'>
             <form onSubmit={handleSubmit}>
                 <div className={`input-wrapper ${isFocused ? 'focused' : ''}`}>
                     <TextField 
                         id="city" 
                         label="Enter City Name" 
                         variant="outlined" 
                         required 
                         value={city} 
                         onChange={handleChange}
                         onFocus={() => setIsFocused(true)}
                         onBlur={() => setIsFocused(false)}
                         disabled={loading}
                         className="search-input"
                     />
                 </div>
                 <br />
                 <br />
                 <Button 
                     variant="contained" 
                     type="submit"
                     disabled={loading}
                     className="search-btn"
                 >
                     {loading ? <CircularProgress size={24} color="inherit" /> : 'Search'}
                 </Button>
                 {error && <Alert severity="error" className="error-alert">No such place exists! Please try another city.</Alert>}
             </form>
        </div>
    );
}