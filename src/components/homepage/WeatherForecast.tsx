"use client";

import { useState, useEffect } from "react";
import {
  Cloud,
  CloudRain,
  Sun,
  Wind,
  Droplets,
  Gauge,
  CloudSnow,
  MapPin,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription } from "@/components/ui/alert";
import { Input } from "@/components/ui/input";

interface WeatherData {
  temp: number;
  feelsLike: number;
  humidity: number;
  windSpeed: number;
  pressure: number;
  precipitation: number;
  weatherCode: number;
  location: string;
  city: string;
  country: string;
}

interface ForecastDay {
  date: string;
  high: number;
  low: number;
  weatherCode: number;
  precipitation: number;
}

export const WeatherForecast = () => {
  const [weather, setWeather] = useState<WeatherData | null>(null);
  const [forecast, setForecast] = useState<ForecastDay[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchCity, setSearchCity] = useState("");

  useEffect(() => {
    getLocationAndWeather();
  }, []);

  const getLocationAndWeather = () => {
    setLoading(true);
    setError(null);

    if (!navigator.geolocation) {
      setError("Geolocation is not supported by your browser");
      setLoading(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (position) => {
        const { latitude, longitude } = position.coords;
        await fetchWeatherData(latitude, longitude);
      },
      (err) => {
        setError(
          "Unable to retrieve your location. Please enable location access."
        );
        setLoading(false);
      }
    );
  };

  const fetchLocationName = async (lat: number, lon: number) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?lat=${lat}&lon=${lon}&format=json`
      );
      const data = await response.json();
      const city =
        data.address.city ||
        data.address.town ||
        data.address.village ||
        data.address.municipality ||
        data.address.county ||
        "Unknown Location";
      const country = data.address.country || "";
      return { city, country };
    } catch {
      return { city: "Unknown Location", country: "" };
    }
  };

  const fetchWeatherData = async (latOrCity: number | string, lon?: number) => {
    try {
      setLoading(true);
      setError(null);

      let lat = 0;
      let lonVal = 0;
      let cityName = "";
      let countryName = "";

      if (typeof latOrCity === "string") {
        // Search by city
        const geoRes = await fetch(
          `https://nominatim.openstreetmap.org/search?city=${latOrCity}&format=json`
        );
        const geoData = await geoRes.json();
        if (!geoData || geoData.length === 0) {
          setError("City not found");
          setLoading(false);
          return;
        }
        lat = parseFloat(geoData[0].lat);
        lonVal = parseFloat(geoData[0].lon);
        cityName = geoData[0].display_name.split(",")[0];
        countryName = geoData[0].display_name.split(",").slice(-1)[0];
      } else {
        lat = latOrCity;
        lonVal = lon!;
        const loc = await fetchLocationName(lat, lonVal);
        cityName = loc.city;
        countryName = loc.country;
      }

      const weatherUrl = `https://api.open-meteo.com/v1/forecast?latitude=${lat}&longitude=${lonVal}&current=temperature_2m,relative_humidity_2m,apparent_temperature,precipitation,weather_code,wind_speed_10m,pressure_msl&daily=weather_code,temperature_2m_max,temperature_2m_min,precipitation_sum&timezone=auto`;

      const response = await fetch(weatherUrl);
      const data = await response.json();

      setWeather({
        temp: Math.round(data.current.temperature_2m),
        feelsLike: Math.round(data.current.apparent_temperature),
        humidity: data.current.relative_humidity_2m,
        windSpeed: Math.round(data.current.wind_speed_10m),
        pressure: Math.round(data.current.pressure_msl),
        precipitation: data.current.precipitation,
        weatherCode: data.current.weather_code,
        location: `${lat.toFixed(2)}°, ${lonVal.toFixed(2)}°`,
        city: cityName,
        country: countryName,
      });

      const forecastData: ForecastDay[] = data.daily.time
        .slice(1, 6)
        .map((date: string, idx: number) => ({
          date: new Date(date).toLocaleDateString("en-US", {
            weekday: "short",
            month: "short",
            day: "numeric",
          }),
          high: Math.round(data.daily.temperature_2m_max[idx + 1]),
          low: Math.round(data.daily.temperature_2m_min[idx + 1]),
          weatherCode: data.daily.weather_code[idx + 1],
          precipitation: data.daily.precipitation_sum[idx + 1],
        }));

      setForecast(forecastData);
      setLoading(false);
    } catch {
      setError("Failed to fetch weather data. Please try again.");
      setLoading(false);
    }
  };

  const handleSearch = (e: React.FormEvent) => {
    e.preventDefault();
    if (!searchCity.trim()) return;
    fetchWeatherData(searchCity.trim());
    setSearchCity("");
  };

  const getWeatherIcon = (code: number, size: "large" | "small" = "large") => {
    const className = size === "large" ? "w-16 h-16" : "w-8 h-8";
    if (code === 0) return <Sun className={`${className} text-yellow-400`} />;
    if (code <= 3) return <Cloud className={`${className} text-gray-400`} />;
    if (code <= 67 || code <= 77)
      return <CloudRain className={`${className} text-blue-400`} />;
    if (code <= 86)
      return <CloudSnow className={`${className} text-blue-200`} />;
    return <Cloud className={`${className} text-gray-400`} />;
  };

  const getWeatherDescription = (code: number) => {
    if (code === 0) return "Clear Sky";
    if (code <= 3) return "Partly Cloudy";
    if (code <= 67) return "Rainy";
    if (code <= 77) return "Snowy";
    if (code <= 86) return "Rain Showers";
    return "Cloudy";
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50 p-4">
        <p className="text-gray-600 text-xl">Loading weather...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-amber-50 p-4">
        <Alert variant="destructive">
          <AlertDescription>{error}</AlertDescription>
        </Alert>
        <Button onClick={getLocationAndWeather} className="mt-4">
          Retry
        </Button>
      </div>
    );
  }

  if (!weather) return null;

  return (
    <div className="min-h-screen p-4 md:p-8 bg-sky-50">
      <div className="max-w-6xl mx-auto">
        {/* City Search */}
        <form
          onSubmit={handleSearch}
          className="flex mb-6 gap-2 justify-center"
        >
          <Input
            type="text"
            placeholder="Search city..."
            value={searchCity}
            onChange={(e) => setSearchCity(e.target.value)}
            className="p-2 rounded-l border border-gray-300 flex-1"
          />
          <Button type="submit" className="rounded-r">
            Search
          </Button>
        </form>

        {/* Current Weather */}
        <Card className="bg-white/80 border-none shadow-md mb-6">
          <CardContent className="p-6 text-gray-900">
            <div className="flex flex-col md:flex-row items-center justify-between">
              <div className="text-center md:text-left">
                <div className="flex items-center justify-center md:justify-start mb-2">
                  <MapPin className="w-5 h-5 mr-2" />
                  <p className="text-lg opacity-80">
                    {weather.city}, {weather.country}
                  </p>
                </div>
                <p className="text-4xl font-bold mb-1">{weather.temp}°C</p>
                <p className="opacity-80">
                  {getWeatherDescription(weather.weatherCode)}
                </p>
              </div>
              <div className="mt-4 md:mt-0">
                {getWeatherIcon(weather.weatherCode)}
              </div>
            </div>

            {/* Weather Details */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6">
              <Card className="bg-sky-100 p-4 text-center">
                <Wind className="w-5 h-5 mx-auto mb-1 text-blue-600" />
                <p>Wind</p>
                <p className="font-bold">{weather.windSpeed} km/h</p>
              </Card>
              <Card className="bg-amber-100 p-4 text-center">
                <Droplets className="w-5 h-5 mx-auto mb-1 text-yellow-600" />
                <p>Humidity</p>
                <p className="font-bold">{weather.humidity}%</p>
              </Card>
              <Card className="bg-green-100 p-4 text-center">
                <Gauge className="w-5 h-5 mx-auto mb-1 text-green-600" />
                <p>Pressure</p>
                <p className="font-bold">{weather.pressure} hPa</p>
              </Card>
              <Card className="bg-sky-100 p-4 text-center">
                <CloudRain className="w-5 h-5 mx-auto mb-1 text-blue-500" />
                <p>Rain</p>
                <p className="font-bold">{weather.precipitation} mm</p>
              </Card>
            </div>
          </CardContent>
        </Card>

        {/* 5-Day Forecast */}
        <Card className="bg-white/80 border-none shadow-md">
          <CardHeader>
            <CardTitle className="text-2xl">5-Day Forecast</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
              {forecast.map((day, idx) => (
                <Card key={idx} className="bg-white/50 p-4 text-center">
                  <p className="font-semibold mb-2">{day.date}</p>
                  {getWeatherIcon(day.weatherCode, "small")}
                  <p className="mt-2">
                    <span className="font-bold">{day.high}°</span>{" "}
                    <span className="opacity-70">{day.low}°</span>
                  </p>
                  {day.precipitation > 0 && (
                    <p className="text-sm mt-1">💧 {day.precipitation}mm</p>
                  )}
                </Card>
              ))}
            </div>
          </CardContent>
        </Card>

        {/* Refresh Button */}
        <div className="text-center mt-6">
          <Button onClick={getLocationAndWeather}>Refresh Weather</Button>
        </div>
      </div>
    </div>
  );
};
