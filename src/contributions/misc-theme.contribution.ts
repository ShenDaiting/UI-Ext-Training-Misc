import { injectable, ThemeContribution } from '@pjnube/flex-sdk';

import extensionTheme from '../assets/themes/misc.json';

@injectable()
export class MiscThemeContribution extends ThemeContribution {
  readonly themeDetails = {
    themeName: 'Misc-theme',
    theme: extensionTheme
  };

  onReady() {
    this.setAsActiveTheme();
  }
}
