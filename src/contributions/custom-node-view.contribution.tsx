import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { CustomNodeView } from '@misc/views/custom-node.view';
import { Cable } from 'lucide-react';

import type { NodeViewData, NodeViewProps, URI, ViewCreatePropsOption } from '@pjnube/flex-sdk';
import { injectable, NodeContribution } from '@pjnube/flex-sdk';

export const CUSTOM_DEMO_VIEW_FACTORY_ID = 'demo-extension-view-factory';
// type YourExtensionWidgetFlexConfig = NodeViewData;
export type CustomDemoConfig = {
  id: string;
  uri?: URI;
  name?: string;
};

export const TEMPLATE_CUSTOM_DEMO_URL = '/customdemo/$id';

const DEFAULT_ID = '100';

@injectable()
export class CustomNodeViewContribution extends NodeContribution<CustomDemoConfig> {
  readonly viewFactoryId: string = 'demo-extension-view-factory';

  readonly contributionDetails = {
    label: { id: 'misc.demo.label', namespace: MISC_NAMESPACE },
    description: { id: 'misc.demo.description', namespace: MISC_NAMESPACE },
    Icon: Cable,
    Component: CustomNodeView
  };

  /**
   * Determines if this contribution can handle the specified component type.
   * This method is used by the priority system to check capability.
   */
  canHandleComponentType(componentType: string): boolean {
    // Example: Only handle specific component node types
    return componentType === 'Util::Random'; // || componentType === 'Control::TicToc';
  }

  /**
   * Determines the priority of this contribution for handling a given URI.
   *
   * The Flex framework uses a priority system when multiple extensions can handle
   * the same URI. The contribution with the highest priority will be selected.
   *
   * - Return 0: This contribution cannot handle the URI
   * - Return > 0: This contribution can handle the URI (higher = more priority)
   */
  handlePriority(uri: URI): number {
    // Use the base implementation which handles the standard logic
    const basePriority = super.handlePriority(uri);

    return basePriority;
  }

  getPropsFromData(data: NodeViewData): NodeViewProps<CustomDemoConfig> {
    return {
      name: data.name ?? '[NoSet]',
      viewProps: {
        id: data.uid
      }
    };
  }

  createViewProps(uri: URI): ViewCreatePropsOption<CustomDemoConfig> & { routeKey: string } {
    const data = uri.extract(TEMPLATE_CUSTOM_DEMO_URL);

    return {
      name: data.name ?? 'CustomDemo',
      viewProps: {
        id: data.id ?? DEFAULT_ID,
        uri
      },
      uri: uri,
      routeKey: data.id ?? DEFAULT_ID
    };
  }
}
