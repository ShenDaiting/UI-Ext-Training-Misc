import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { DASHBOARD_WIDGET_CATEGORY } from '@pjoshua-plus/dashboard-sdk';
import { DashboardWidgetFactory, DashboardWidgetProps, WidgetContribution } from '@pjoshua-plus/dashboard-sdk/widget';
import { Cat } from 'lucide-react';

import { injectable } from '@pjnube/flex-sdk';

import { DemoWidget } from './demo-widget';
import { DEMO_WIDGET_METADATA, DemoWidgetProperties } from './demo-widget-manifest';

@injectable()
export class DemoWidgetContribution extends WidgetContribution<DemoWidgetProperties> {
  // Unique identifier for your widget
  widgetId = 'demo-widget';

  // Widget contribution details
  contributionDetails = {
    // Widget label (supports i18n)
    label: {
      id: 'misc.demoWidget.title',
      namespace: MISC_NAMESPACE
    },

    // Widget description (supports i18n)
    description: {
      id: 'misc.demoWidget.description',
      namespace: MISC_NAMESPACE
    },

    // Widget metadata (layout, properties, etc.)
    metadata: DEMO_WIDGET_METADATA,

    // Icon component for widget palette
    Icon: Cat,

    // Widget category for organization in palette
    category: DASHBOARD_WIDGET_CATEGORY.MONITORING, // or CONTROL, LAYOUT, CHART

    // Main widget component
    Component: DemoWidget
  };

  // Create widget configuration
  createWidgetConfig(_: DashboardWidgetFactory, widgetMetadata?: DashboardWidgetProps<DemoWidgetProperties>) {
    return widgetMetadata ?? {};
  }
}
