import React from 'react';
import { withQueryClientProvider } from '@misc/query-client';
import { DashboardPropertyEditor } from '@pjoshua-plus/dashboard-sdk';
import { DASHBOARD_WIDGET_COMPONENT } from '@pjoshua-plus/dashboard-sdk';
import type { DashboardWidgetProps } from '@pjoshua-plus/dashboard-sdk/widget';

import type { ComponentCreateOption } from '@pjnube/flex-sdk';

import { WeatherWidgetComponent } from './weather-widget-component';
import type { WeatherWidgetProperties } from './weather-widget-manifest';
import { customWidgets, schema, uiSchema } from './weather-widget-manifest';

type WeatherWidgetProps = DashboardWidgetProps<WeatherWidgetProperties>;

export const WeatherWidget = withQueryClientProvider((props: ComponentCreateOption<WeatherWidgetProps>) => {
  const metadata = props.metadata;

  // Render property editor on the sidebar
  if (metadata.widgetComponent === DASHBOARD_WIDGET_COMPONENT.EDITOR) {
    return (
      <DashboardPropertyEditor
        schema={schema}
        uiSchema={uiSchema}
        customWidgets={customWidgets}
        formData={metadata.widgetNode.properties}
        onChange={(event) => {
          // Handle property changes
          const updatedProperties = event.formData as WeatherWidgetProperties;

          metadata.onChange({
            ...metadata.widgetNode,
            properties: updatedProperties
          });
        }}
      />
    );
  }

  // Render actual widget component
  return <WeatherWidgetComponent {...metadata} />;
});
