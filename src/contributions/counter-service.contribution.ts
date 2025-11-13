import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { CounterPage } from '@misc/pages/counter.page';
import { Calculator } from 'lucide-react';

import { injectable, ServiceContribution } from '@pjnube/flex-sdk';

export const COUNTER_SERVICE_FACTORY_ID = 'counter-service-factory-id';

@injectable()
export class CounterServiceContribution extends ServiceContribution {
  readonly viewFactoryId: string = COUNTER_SERVICE_FACTORY_ID;

  protected readonly contributionDetails = {
    serviceName: {
      id: 'misc.counter.label',
      namespace: MISC_NAMESPACE
    },
    Icon: Calculator,
    Component: CounterPage
  };
}
