import Card from '@mui/material/Card';
import CardContent from '@mui/material/CardContent';
import CardMedia from '@mui/material/CardMedia';
import Typography from '@mui/material/Typography';
import { WiDaySunny, WiCloudy, WiRain, WiSnow, WiDayCloudyHigh, WiHumidity } from 'react-icons/wi';
import { useEffect, useState } from 'react';
import './InfoBox.css';

export default function InfoBox({info}){
    const [showCard, setShowCard] = useState(false);

    useEffect(() => {
        setShowCard(true);
    }, [info.city]);

    let INIT_URL="https://images.unsplash.com/photo-1612251276789-9b1a8f2add8b?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8MTJ8fGNsZWFyJTIwc2t5fGVufDB8fDB8fHww&auto=format&fit=crop&q=60&w=600"
    const HOT_URL="https://images.unsplash.com/photo-1524594081293-190a2fe0baae?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8M3x8aG90JTIwd2VhdGhlcnxlbnwwfHwwfHx8MA%3D%3D&auto=format&fit=crop&q=60&w=1000"
    const COLD_URL="https://images.unsplash.com/photo-1668531387310-9c3c2f272d52?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8NHx8Y29sZCUyMHdlYXRoZXJ8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1000"
    const RAIN_URL="https://images.unsplash.com/photo-1507027682794-35e6c12ad5b4?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8cmFpbnklMjBkYXl8ZW58MHx8MHx8fDA%3D&auto=format&fit=crop&q=60&w=1000"

    const getWeatherIcon = () => {
        const weather = info.weather?.toLowerCase() || "";
        if (weather.includes("rain")) return <WiRain className="weather-icon-lg" />;
        if (weather.includes("snow")) return <WiSnow className="weather-icon-lg" />;
        if (weather.includes("cloud")) return <WiCloudy className="weather-icon-lg" />;
        if (weather.includes("clear") || weather.includes("sunny")) return <WiDaySunny className="weather-icon-lg" />;
        if (weather.includes("partly")) return <WiDayCloudyHigh className="weather-icon-lg" />;
        return <WiDayCloudyHigh className="weather-icon-lg" />;
    };

    const backgroundImage = info.humidity > 80 ? RAIN_URL : info.temp > 15 ? HOT_URL : COLD_URL;
  
    return(
        <div className="InfoBox">
            <div className={`card-container ${showCard ? 'show' : ''}`}>
                <Card className="weather-card" sx={{ maxWidth: 400, backdropFilter: "blur(10px)" }}>
                    <CardMedia
                        sx={{ 
                            height: 180, 
                            backgroundImage: `url(${backgroundImage})`,
                            backgroundSize: 'cover',
                            backgroundPosition: 'center',
                            display: "flex", 
                            alignItems: "center", 
                            justifyContent: "center",
                            position: 'relative'
                        }}
                    >
                        <div style={{position: 'absolute', inset: 0, background: "linear-gradient(135deg, rgba(102, 126, 234, 0.3), rgba(118, 75, 162, 0.3))", display: "flex", alignItems: "center", justifyContent: "center"}}>
                            <div className="weather-icon-container">
                                {getWeatherIcon()}
                            </div>
                        </div>
                    </CardMedia>
                    <CardContent className="card-content">
                        <Typography gutterBottom variant="h4" component="div" className="city-name">
                            {info.city}
                        </Typography>
                        <Typography variant="h2" component="div" className="temperature-display">
                            {Math.round(info.temp)}<span className="temp-unit">°C</span>
                        </Typography>
                        <Typography variant="body2" sx={{ color: 'text.secondary', fontStyle: 'italic', marginBottom: '20px' }} component={"span"}>
                            Feels like {Math.round(info.feelsLike)}°C • {info.weather}
                        </Typography>
                        
                        <div className="weather-details">
                            <div className="detail-item">
                                <WiDaySunny className="detail-icon" />
                                <span className="detail-label">Min</span>
                                <span className="detail-value">{Math.round(info.tempMin)}°C</span>
                            </div>
                            <div className="detail-item">
                                <WiDaySunny className="detail-icon" />
                                <span className="detail-label">Max</span>
                                <span className="detail-value">{Math.round(info.tempMax)}°C</span>
                            </div>
                            <div className="detail-item">
                                <WiHumidity className="detail-icon" />
                                <span className="detail-label">Humidity</span>
                                <span className="detail-value">{info.humidity}%</span>
                            </div>
                        </div>
                    </CardContent>
                </Card>
            </div>
        </div>
    )
}