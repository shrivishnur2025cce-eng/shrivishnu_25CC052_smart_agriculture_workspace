import { CloudSun, Droplets, Wind, SunMedium } from 'lucide-react';

export default function Weather() {
  return <section className="page-stack"><div className="page-intro"><div><h1>Weather overview</h1><p>A simple weather planning area for your farm.</p></div><span className="demo-chip">DEMO WEATHER</span></div>
    <div className="weather-hero"><div><span className="banner-tag"><CloudSun size={14} /> WEATHER SNAPSHOT</span><h1>28° <small>Partly cloudy</small></h1><p>Sample conditions · Pollachi, Tamil Nadu</p><p className="weather-note">This is placeholder data for the project demo, not a live forecast.</p></div><div className="weather-sun">🌤️</div></div>
    <div className="stats-grid weather-stats"><div className="stat-card"><div className="stat-icon blue"><Droplets /></div><p>Humidity</p><h3>68%</h3><small>Sample value</small></div><div className="stat-card"><div className="stat-icon orange"><Wind /></div><p>Wind speed</p><h3>12 km/h</h3><small>Sample value</small></div><div className="stat-card"><div className="stat-icon purple"><SunMedium /></div><p>UV index</p><h3>Moderate</h3><small>Sample value</small></div></div>
    <div className="content-card"><h3>Planning reminder</h3><p className="muted-copy">Check a trusted local forecast before irrigation, spraying or other weather-sensitive farm work. You can connect a weather API later as an upgrade.</p></div>
  </section>;
}
