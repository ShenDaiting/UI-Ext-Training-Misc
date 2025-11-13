import { CUSTOM_WIDGET_MAP } from '@pjoshua-plus/dashboard-sdk';

import type { PropertyEditorSchema, UiSchema } from '@pjnube/flex-sdk';

// Define your widget's property types
export type WeatherWidgetProperties = Partial<{
  title: string;
  fontColor: string;
  city: string;
}>;

// Define the JSON Schema for your widget properties
// This schema is used by React JSON Schema Form (RJSF)
// See: https://rjsf-team.github.io/react-jsonschema-form/docs/
export const schema: PropertyEditorSchema = {
  type: 'object' as const,
  properties: {
    title: {
      title: 'Title', // Display name in property editor
      type: 'string', // JSON Schema type
      group: 'General', // Property group for organization
      default: 'Hello World' // Default value
    },
    fontColor: {
      title: 'Color',
      type: 'string',
      group: 'Appearance',
      default: '#0033aa'
    },
    city: {
      title: 'City',
      type: 'string',
      oneOf: [
        { title: 'Beijing, China', const: '101010100' },
        { title: 'Shanghai, China', const: '101020100' },
        { title: 'Xian, China', const: '101110101' },
        { title: 'Chongqing, China', const: '101040100' },
        { title: 'Shenzhen, China', const: '101280601' }
      ],
      default: '101280601'
    }
  }
};

// Define UI Schema for custom rendering
// Controls how form fields are rendered in the property editor
export const uiSchema: UiSchema = {
  fontColor: { 'ui:widget': 'color' }, // Render as color picker
  fontSize: { 'ui:widget': 'select' }, // Render as dropdown
  title: { 'ui:placeholder': 'Enter title...' } // Add placeholder text
};

// Use built-in custom widgets from dashboard SDK
// These provide enhanced form controls for common use cases
export const customWidgets = CUSTOM_WIDGET_MAP;

// Widget metadata configuration
export const DEMO_WIDGET_METADATA = {
  // Default layout when widget is dropped onto dashboard
  gridPanelLayout: {
    w: 4, // Width in grid units
    h: 4, // Height in grid units
    minW: 2, // Minimum width
    minH: 2, // Minimum height
    maxW: 12, // Maximum width
    maxH: 12 // Maximum height
  },

  // Default field for data binding (used when dragging from node tree)
  // defaultDatabindingField: 'value',

  // Function to generate default properties
  getDefaultProperties: () => {
    return {
      title: 'Have a happy day!',
      fontColor: '#0066bb',
      fontSize: '24'
    };
  },

  // deriveDefaultPropertiesFromSchema(schema),

  // Property editor configuration for external extensions
  getPropertyEditorInfo: () => ({
    schema,
    uiSchema,
    customWidgets
  })
};
