import { MISC_NAMESPACE } from '@misc/constants/extension.constants';
import { WelcomePage } from '@misc/pages/welcome.page';

import { injectable, WelcomePageComponentContribution } from '@pjnube/flex-sdk';

@injectable()
export class WelcomePageContribution extends WelcomePageComponentContribution {
  readonly componentFactoryId = 'misc-welcome-page';

  welcomeContributionDetails = {
    label: { id: 'misc.welcome.label', namespace: MISC_NAMESPACE },
    Component: WelcomePage
  };
}
