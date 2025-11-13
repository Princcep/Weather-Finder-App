import SearchBox from "./searchBox";
import InfoBox from "./InfoBox";
import { useState, useEffect } from "react";
import './WeatherApp.css';

export default function WeatherApp(){
    const [weatherInfo,setWeatherInfo]=useState({
        city: "Dehradun",
        feelsLike: 16.9,
        humidity: 74,
        temp: 17.19,
        tempMax: undefined,
        tempMin: 17.19,
        weather: "partly cloudy"
    });

    const [isUpdated, setIsUpdated] = useState(false);

    let updateInfo = (newInfo)=>{
        setWeatherInfo(newInfo);
        setIsUpdated(true);
        setTimeout(() => setIsUpdated(false), 1000);
    }

    // Add parallax scroll effect
    useEffect(() => {
        const handleScroll = () => {
            const elements = document.querySelectorAll('.app-header');
            elements.forEach(el => {
                const scrollPosition = window.scrollY;
                el.style.transform = `translateY(${scrollPosition * 0.5}px)`;
            });
        };

        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Add mouse movement effect to background
    useEffect(() => {
        const handleMouseMove = (e) => {
            const body = document.body;
            const x = (e.clientX / window.innerWidth) * 10;
            const y = (e.clientY / window.innerHeight) * 10;
            body.style.backgroundPosition = `${x}% ${y}%`;
        };

        window.addEventListener('mousemove', handleMouseMove);
        return () => window.removeEventListener('mousemove', handleMouseMove);
    }, []);
    
    return(
        <div className="WeatherApp">
            <div className={`app-header ${isUpdated ? 'updated' : ''}`}>
                <h1 className="app-title">⛅ Weather Finder</h1>
                <p className="app-subtitle">Get real-time weather information for any city</p>
            </div>
            <SearchBox updateInfo={updateInfo}/>
            <InfoBox info={weatherInfo}/>
        </div>
    )
}