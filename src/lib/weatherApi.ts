export interface WeatherResponse {
  temp: number;
  condition: string;
  humidity: number;
  windSpeed: number;
  visibility: number;
  location: string;
}

export const fetchWeather = async (city: string): Promise<WeatherResponse> => {
  const apiKey = process.env.NEXT_PUBLIC_WEATHER_API_KEY;
  const res = await fetch(
    `https://api.openweathermap.org/data/2.5/weather?q=${city}&units=metric&appid=${apiKey}`
  );

  if (!res.ok) throw new Error("City not found");

  const data = await res.json();
  return {
    temp: data.main.temp,
    condition: data.weather[0].description,
    humidity: data.main.humidity,
    windSpeed: data.wind.speed,
    visibility: data.visibility / 1000, // meters to km
    location: `${data.name}, ${data.sys.country}`,
  };
};
