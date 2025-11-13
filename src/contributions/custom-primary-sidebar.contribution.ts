import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { CustomPrimarySidebarView } from '@misc/views/custom-primary-sidebar.view';
import { Star } from 'lucide-react';

import { injectable, PrimarySidebarContribution } from '@pjnube/flex-sdk';

import { COUNTER_SERVICE_FACTORY_ID } from './counter-service.contribution';

@injectable()
export class CustomPrimarySidebarContribution extends PrimarySidebarContribution {
  readonly viewFactoryId = 'custom-primary-sidebar-view-factory';

  protected readonly contributionDetails = {
    sidebarName: { id: 'misc.palette.label', namespace: MISC_NAMESPACE },
    Icon: Star,
    Component: CustomPrimarySidebarView,
    attachToViewFactories: [COUNTER_SERVICE_FACTORY_ID]
  };
}
