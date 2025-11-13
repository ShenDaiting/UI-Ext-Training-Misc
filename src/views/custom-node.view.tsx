import { MISC_NAMESPACE } from '@misc/constants/extension.constants';

import type { NodeViewData, NodeViewProps } from '@pjnube/flex-sdk';
import { useTranslation } from '@pjnube/flex-sdk';
import { Card, CardContent } from '@pjnube/flex-ui/card';

export function CustomNodeView(props: NodeViewProps<NodeViewData>) {
  const { t } = useTranslation(MISC_NAMESPACE);

  return (
    <div className="p-4">
      <Card>
        <CardContent>
          <div className="flex flex-col gap-4">
            <h2 className="font-bold">{t('misc.demo.customNodeView')}</h2>
            <div>Test from {props.name}</div>
            <div>Description: From ui-training-misc extension</div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
