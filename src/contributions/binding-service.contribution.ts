import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { BindingPage } from '@misc/pages/binding.page';
import { Sun } from 'lucide-react';

import { injectable, ServiceContribution } from '@pjnube/flex-sdk';

export const BINDING_SERVICE_FACTORY_ID = 'binding-service-factory-id';

@injectable()
export class BindingServiceContribution extends ServiceContribution {
  readonly viewFactoryId: string = BINDING_SERVICE_FACTORY_ID;

  protected readonly contributionDetails = {
    serviceName: {
      id: 'misc.binding.label',
      namespace: MISC_NAMESPACE
    },
    Icon: Sun,
    Component: BindingPage
  };
}
