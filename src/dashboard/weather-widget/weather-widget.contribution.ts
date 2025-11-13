import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { DASHBOARD_WIDGET_CATEGORY } from '@pjoshua-plus/dashboard-sdk';
import { DashboardWidgetFactory, DashboardWidgetProps, WidgetContribution } from '@pjoshua-plus/dashboard-sdk/widget';
import { Sun } from 'lucide-react';

import { injectable } from '@pjnube/flex-sdk';

import { WeatherWidget } from './weather-widget';
import { DEMO_WIDGET_METADATA, WeatherWidgetProperties } from './weather-widget-manifest';

@injectable()
export class WeatherWidgetContribution extends WidgetContribution<WeatherWidgetProperties> {
  // Unique identifier for your widget
  widgetId = 'weather-widget';

  // Widget contribution details
  contributionDetails = {
    // Widget label (supports i18n)
    label: {
      id: 'misc.weatherWidget.title',
      namespace: MISC_NAMESPACE
    },

    // Widget description (supports i18n)
    description: {
      id: 'misc.weatherWidget.description',
      namespace: MISC_NAMESPACE
    },

    // Widget metadata (layout, properties, etc.)
    metadata: DEMO_WIDGET_METADATA,

    // Icon component for widget palette
    Icon: Sun,

    // Widget category for organization in palette
    category: DASHBOARD_WIDGET_CATEGORY.MONITORING, // or CONTROL, LAYOUT, CHART

    // Main widget component
    Component: WeatherWidget
  };

  // Create widget configuration
  createWidgetConfig(_: DashboardWidgetFactory, widgetMetadata?: DashboardWidgetProps<WeatherWidgetProperties>) {
    return widgetMetadata ?? {};
  }
}
