import { useState } from 'react';
import { TEMPLATE_CUSTOM_DEMO_URL } from '@misc/contributions/custom-node-view.contribution';
import { Moon, Sparkle, Sun } from 'lucide-react';

import type { NodeViewData, NodeViewProps, TreeNode } from '@pjnube/flex-sdk';
import { NodeTreeMenuItems, URI, useViewOpener } from '@pjnube/flex-sdk';

export function CustomPrimarySidebarView(props: NodeViewProps<NodeViewData>) {
  const { replace } = useViewOpener();

  const [selectedIds, setSelectedIds] = useState<string[]>([]);
  const nodeHandler = (key: string) => {
    // console.log('nodeHandler', key);
    setSelectedIds([key]);
    replace(URI.expand(TEMPLATE_CUSTOM_DEMO_URL, { id: key }));
  };

  const Nodes: TreeNode = {
    id: '100',
    routeKey: '100',
    label: { id: 'Root' },
    Icon: <Moon />,
    IconOpen: <Sun />,
    children: [
      { id: '101', routeKey: '101', label: { id: 'Hello' }, Icon: <Sparkle />, handler: () => nodeHandler('101') },
      { id: '102', routeKey: '102', label: { id: 'World' }, Icon: <Sparkle />, handler: () => nodeHandler('102') },
      { id: '103', routeKey: '103', label: { id: 'Demo' }, Icon: <Sparkle />, handler: () => nodeHandler('103') }
    ]
  };

  return (
    <div className="p-0">
      {/* <TreeView className="rounded-none border-none bg-transparent p-0" data={TreeItems}></TreeView> */}
      <NodeTreeMenuItems
        // key={categoryNode.id}
        treeNode={Nodes}
        // handleDragStart={handleDragStartForTree}
        activeRouteKeys={selectedIds}
        expandAll={true}
      />
    </div>
  );
}
