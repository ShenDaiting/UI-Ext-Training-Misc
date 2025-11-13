import '@pjnube/flex-sdk/style.css';

import { FlexSdk } from '@pjnube/flex-sdk';

import extensionJson from '../extension.json';
import container from './module-entry';

const apiBaseUrl = import.meta.env.PUBLIC_API_BASE_URL;

export const App = () => {
  return <FlexSdk extension={extensionJson} appModules={[container(extensionJson)]} apiBaseUrl={apiBaseUrl} />;
};
