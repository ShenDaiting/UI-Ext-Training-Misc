export type WeatherMessage = {
  code: string;
  name: string;
  now: {
    temp: string;
    feelsLike: string;
    dew: string;
    humidity: string;
    text: string;
  };
};

export const isWeatherMessage = (data: unknown): data is WeatherMessage => {
  if (
    data &&
    typeof data === 'object' &&
    'code' in data &&
    'name' in data &&
    'now' in data &&
    typeof data.now === 'object'
  ) {
    return true;
  }

  return false;
};
