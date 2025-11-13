import { useEffect, useState } from 'react';
import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import axios from 'axios';

import { useEventBus, useLogger, useTranslation } from '@pjnube/flex-sdk';
import { Button } from '@pjnube/flex-ui/button';
import { Card, CardContent } from '@pjnube/flex-ui/card';
import { Label } from '@pjnube/flex-ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@pjnube/flex-ui/select';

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

export const WeatherPage = () => {
  const { t } = useTranslation(MISC_NAMESPACE);
  const { emit } = useEventBus();

  const [isLoading, setIsLoading] = useState(false);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [selectedCity, setSelectedCity] = useState<string>('Shenzhen, China');

  const logger = useLogger('WeatherPage');

  const fetchWeatherData = async () => {
    try {
      if (!selectedCity) {
        return;
      }

      const city = CityList.find((c) => c.name === selectedCity);

      if (!city) {
        return;
      }
      logger.info('Fetching weather data for ' + city.name + ' :: ' + city.code);

      setIsLoading(true);

      const response = await axios.get<WeatherData>(API_URL + city.code, { headers: { 'X-QW-Api-Key': API_KEY } });

      setWeatherData(response.data);

      emit('ui-training-misc.weather.update', { ...response.data, ...city });
    } catch {
      // Handle error silently for now
      setWeatherData(null);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    void fetchWeatherData();
  }, []);

  return (
    <div className="p-4">
      <h1 className="mb-4 text-2xl font-bold">{t('misc.weather.title')}</h1>

      {/* Weather Card */}
      <Card className="mb-6">
        <CardContent className="flex min-h-48 flex-col gap-6">
          <div>
            <div className="flex items-center gap-4">
              <Label className="font-medium">City name</Label>
              <Select
                value={selectedCity}
                onValueChange={(value) => {
                  setSelectedCity(value);
                }}>
                <SelectTrigger className="w-56">
                  <SelectValue placeholder="Select a city" />
                </SelectTrigger>
                <SelectContent>
                  {CityList.map((city) => (
                    <SelectItem key={city.name} value={city.name}>
                      {city.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <Button variant="default" onClick={fetchWeatherData}>
                Refresh
              </Button>
            </div>
          </div>
          {isLoading ? (
            <p className="px-8">Loading weather data...</p>
          ) : (
            weatherData && (
              <div className="space-y-2 px-8 font-normal">
                <p>Temperature: {weatherData.now.temp}°C</p>
                <p>Feels like: {weatherData.now.feelsLike}°C</p>
                <p>Humidity: {weatherData.now.humidity}%</p>
                <p>Condition: {weatherData.now.text}</p>
              </div>
            )
          )}
        </CardContent>
      </Card>
    </div>
  );
};
