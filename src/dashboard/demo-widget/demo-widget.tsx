import React from 'react';
import { withQueryClientProvider } from '@misc/query-client';
import { DashboardPropertyEditor } from '@pjoshua-plus/dashboard-sdk';
import { DASHBOARD_WIDGET_COMPONENT } from '@pjoshua-plus/dashboard-sdk';
import type { DashboardWidgetProps } from '@pjoshua-plus/dashboard-sdk/widget';

import type { ComponentCreateOption } from '@pjnube/flex-sdk';

import { DemoWidgetComponent } from './demo-widget-component';
import type { DemoWidgetProperties } from './demo-widget-manifest';
import { customWidgets, schema, uiSchema } from './demo-widget-manifest';

type DemoWidgetProps = DashboardWidgetProps<DemoWidgetProperties>;

export const DemoWidget = withQueryClientProvider((props: ComponentCreateOption<DemoWidgetProps>) => {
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
          const updatedProperties = event.formData as DemoWidgetProperties;

          metadata.onChange({
            ...metadata.widgetNode,
            properties: updatedProperties
          });
        }}
      />
    );
  }

  // Render actual widget component
  return <DemoWidgetComponent {...metadata} />;
});
