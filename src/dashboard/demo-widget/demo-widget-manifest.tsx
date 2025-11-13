import { CUSTOM_WIDGET_MAP } from '@pjoshua-plus/dashboard-sdk';

import type { PropertyEditorSchema, UiSchema } from '@pjnube/flex-sdk';

// Define your widget's property types
export type DemoWidgetProperties = Partial<{
  value: string | number;
  color: string;
  fontSize: string;
  opacity: number;
  isEnabled: boolean;
}>;

// Define the JSON Schema for your widget properties
// This schema is used by React JSON Schema Form (RJSF)
// See: https://rjsf-team.github.io/react-jsonschema-form/docs/
export const schema: PropertyEditorSchema = {
  type: 'object' as const,
  properties: {
    value: {
      title: 'Value', // Display name in property editor
      type: 'string', // JSON Schema type
      group: 'General', // Property group for organization
      default: 'Hello World' // Default value
    },
    color: {
      title: 'Color',
      type: 'string',
      group: 'Appearance',
      default: '#0033aa'
    },
    fontSize: {
      title: 'Font Size',
      type: 'string',
      group: 'Appearance',
      enum: ['12', '14', '16', '18', '20', '24', '28', '32', '36', '40', '44', '48'], // Dropdown options
      default: '24'
    },
    isEnabled: {
      title: 'Enabled',
      type: 'boolean',
      group: 'General',
      default: true
    }
  }
};

// Define UI Schema for custom rendering
// Controls how form fields are rendered in the property editor
export const uiSchema: UiSchema = {
  color: { 'ui:widget': 'color' }, // Render as color picker
  fontSize: { 'ui:widget': 'select' }, // Render as dropdown
  value: { 'ui:placeholder': 'Enter value...' } // Add placeholder text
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
  defaultDatabindingField: 'value',

  // Function to generate default properties
  getDefaultProperties: () => {
    return {
      value: 'Foo Bar',
      color: '#0033aa',
      fontSize: '24',
      isEnabled: true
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
