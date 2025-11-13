import type { CSSProperties } from 'react';
import { useMemo } from 'react';
import { useDynamicValuesWatch } from '@pjoshua-plus/dashboard-sdk';
import type { DashboardWidgetProps } from '@pjoshua-plus/dashboard-sdk/widget';

import type { DemoWidgetProperties } from './demo-widget-manifest';

export const DemoWidgetComponent = ({ properties }: DashboardWidgetProps<DemoWidgetProperties>) => {
  // Use useDynamicValuesWatch to get real-time data binding values
  // This hook automatically resolves any DataBinding objects in properties
  // to their current values from the control engine

  const data = useDynamicValuesWatch(properties);

  // Process your widget data using useMemo for performance
  const { processedValue, style } = useMemo(() => {
    // Extract properties from data (already resolved by useDynamicValuesWatch)
    const value = data.value ?? 'Default Value';
    const color = data.color ?? '#000000';
    const fontSize = data.fontSize ?? '14';

    // Create computed styles
    const style: CSSProperties = {
      color,
      fontSize: `${fontSize}px`
    };

    return {
      processedValue: String(value),
      style
    };
  }, [data]);

  // const processedValue = 'No Data';

  // const style: CSSProperties = {};

  return (
    <div className="flex size-full items-center justify-center">
      <div style={style}>{processedValue}</div>
    </div>
  );
};
