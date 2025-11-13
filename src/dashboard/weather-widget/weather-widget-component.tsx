import type { CSSProperties } from 'react';
import { useEffect, useMemo, useState } from 'react';
import { useDynamicValuesWatch } from '@pjoshua-plus/dashboard-sdk';
import type { DashboardWidgetProps } from '@pjoshua-plus/dashboard-sdk/widget';
import axios from 'axios';
import { CloudFog, CloudRain, Cloudy, Snowflake, Sun } from 'lucide-react';

import type { WeatherWidgetProperties } from './weather-widget-manifest';

interface WeatherData {
  now: {
    temp: string;
    humidity: string;
    feelsLike: string;
    text: string;
  };
}

const CityList = [
  { name: 'Beijing, China', code: '101010100' },
  { name: 'Shanghai, China', code: '101020100' },
  { name: 'Xian, China', code: '101110101' },
  { name: 'Chongqing, China', code: '101040100' },
  { name: 'Shenzhen, China', code: '101280601' }
];

const API_KEY = 'f1271677490e4a8282cae1baeb847dd8';
const API_URL = 'https://ng7qqeegw4.re.qweatherapi.com/v7/weather/now?lang=en&location=';

export const WeatherWidgetComponent = ({ properties }: DashboardWidgetProps<WeatherWidgetProperties>) => {
  const [isLoading, setIsLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);

  // Use useDynamicValuesWatch to get real-time data binding values
  // This hook automatically resolves any DataBinding objects in properties
  // to their current values from the control engine
  const data = useDynamicValuesWatch(properties);

  // Process your widget data using useMemo for performance
  const { title, cityCode, cityName, style } = useMemo(() => {
    // Extract properties from data (already resolved by useDynamicValuesWatch)
    const title = data.title ?? 'Untitled';
    const color = data.fontColor ?? '#000000';
    const cityCode = data.city ?? '101280601';

    const cityName = CityList.find((c) => c.code === cityCode)?.name ?? 'Unknown';

    // Create computed styles
    const style: CSSProperties = { color };

    return { title, cityCode, cityName, style };
  }, [data]);

  const fetchWeatherData = async () => {
    try {
      if (!cityCode) {
        return;
      }

      setIsLoading(true);

      const response = await axios.get<WeatherData>(API_URL + cityCode, { headers: { 'X-QW-Api-Key': API_KEY } });

      setWeatherData(response.data);
    } catch {
      // Handle error silently for now
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchWeatherData();
  }, [cityCode]);

  const renderIcon = (text: string) => {
    if (!text) {
      return '';
    }
    if (text.toLowerCase().includes('cloud') || text.toLowerCase().includes('overcast')) {
      return <Cloudy />;
    } else if (text.toLowerCase().includes('sunny')) {
      return <Sun />;
    } else if (text.toLowerCase().includes('rain')) {
      return <CloudRain />;
    } else if (text.toLowerCase().includes('snow')) {
      return <Snowflake />;
    } else if (text.toLowerCase().includes('fog')) {
      return <CloudFog />;
    }

    return '';
  };

  return (
    <div className="flex size-full flex-col items-center justify-center" style={style}>
      <div className="text-lg font-bold">{title}</div>
      {weatherData && !isLoading && (
        <div>
          <p className="font-bold">{cityName}</p>
          <p>Temperature: {weatherData.now.temp}°C</p>
          <p>Feels like: {weatherData.now.feelsLike}°C</p>
          <p>Humidity: {weatherData.now.humidity}%</p>
          <p className="flex items-center gap-2">
            Condition: {weatherData.now.text}
            <div className="text-xl">{renderIcon(weatherData.now.text)}</div>
          </p>
        </div>
      )}
    </div>
  );
};
