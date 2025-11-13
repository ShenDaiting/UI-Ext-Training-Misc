import { MISC_NAMESPACE } from '@misc/constants/extension.constants';

import { useTranslation } from '@pjnube/flex-sdk';

export const WelcomePage = () => {
  const { t } = useTranslation(MISC_NAMESPACE);

  return (
    <div className="flex size-full flex-col items-center justify-center gap-4">
      <h1 className="flex items-center gap-3 text-2xl">
        <img title="logo" src="/logo_md.png" width="130" />
        {t('misc.welcome.title')}
      </h1>
      <p className="text-lg">{t('misc.welcome.description')}</p>
    </div>
  );
};
