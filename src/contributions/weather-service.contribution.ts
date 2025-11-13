import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { WeatherPage } from '@misc/pages/weather.page';
import { Sun } from 'lucide-react';

import { injectable, ServiceContribution } from '@pjnube/flex-sdk';

export const WEATHER_SERVICE_FACTORY_ID = 'weather-service-factory-id';

@injectable()
export class WeatherServiceContribution extends ServiceContribution {
  readonly viewFactoryId: string = WEATHER_SERVICE_FACTORY_ID;

  protected readonly contributionDetails = {
    serviceName: {
      id: 'misc.weather.label',
      namespace: MISC_NAMESPACE
    },
    Icon: Sun,
    Component: WeatherPage
  };
}
