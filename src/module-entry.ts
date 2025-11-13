import { DashboardSDKModule, WidgetContribution } from '@pjoshua-plus/dashboard-sdk';

import type { FlexModuleExtension } from '@pjnube/flex-sdk';
import {
  FlexModule,
  LanguageContribution,
  mergeModules,
  NodeContribution,
  PrimarySidebarContribution,
  ServiceContribution,
  ThemeContribution,
  WelcomePageComponentContribution
} from '@pjnube/flex-sdk';

import { BindingServiceContribution } from './contributions/binding-service.contribution';
import { CounterServiceContribution } from './contributions/counter-service.contribution';
import { CustomNodeViewContribution } from './contributions/custom-node-view.contribution';
import { CustomPrimarySidebarContribution } from './contributions/custom-primary-sidebar.contribution';
import { MiscLanguageContribution } from './contributions/misc-language.contribution';
import { MiscThemeContribution } from './contributions/misc-theme.contribution';
import { WeatherServiceContribution } from './contributions/weather-service.contribution';
import { WelcomePageContribution } from './contributions/welcome.contribution';
import { DemoWidgetContribution } from './dashboard/demo-widget';
import { WeatherWidgetContribution } from './dashboard/weather-widget';

export default (extension: FlexModuleExtension) =>
  mergeModules(
    FlexModule((module) => {
      LanguageContribution.addContribution(module, MiscLanguageContribution);
      ServiceContribution.addContribution(module, CounterServiceContribution);
      ServiceContribution.addContribution(module, WeatherServiceContribution);
      ServiceContribution.addContribution(module, BindingServiceContribution);

      NodeContribution.addContribution(module, CustomNodeViewContribution);

      PrimarySidebarContribution.addContribution(module, CustomPrimarySidebarContribution);

      WelcomePageComponentContribution.addContribution(module, WelcomePageContribution);

      ThemeContribution.addContribution(module, MiscThemeContribution);

      WidgetContribution.addContribution(module, DemoWidgetContribution);
      WidgetContribution.addContribution(module, WeatherWidgetContribution);
    })(extension),
    DashboardSDKModule(extension)
  );

// export default FlexModule((module) => {
//   LanguageContribution.addContribution(module, MiscLanguageContribution);
//   ServiceContribution.addContribution(module, CounterServiceContribution);
//   ServiceContribution.addContribution(module, WeatherServiceContribution);
//   ServiceContribution.addContribution(module, BindingServiceContribution);

//   NodeContribution.addContribution(module, CustomNodeViewContribution);

//   PrimarySidebarContribution.addContribution(module, CustomPrimarySidebarContribution);

//   WelcomePageComponentContribution.addContribution(module, WelcomePageContribution);

//   ThemeContribution.addContribution(module, MiscThemeContribution);
// });
