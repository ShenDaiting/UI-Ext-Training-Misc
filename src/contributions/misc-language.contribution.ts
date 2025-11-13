import { MISC_NAMESPACE } from '@misc/constants/extension.constants';

import { injectable, LanguageContribution } from '@pjnube/flex-sdk';

import { defaultTranslation } from '../assets';

const DEFAULT_LANGUAGE = 'en';

@injectable()
export class MiscLanguageContribution extends LanguageContribution {
  readonly languageDetails = {
    languageName: DEFAULT_LANGUAGE,
    translations: defaultTranslation,
    namespace: MISC_NAMESPACE
  };
}
