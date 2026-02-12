import { TonConnect } from '@tonconnect/sdk';

{
  "url": "<app-url>",                        // required
  "name": "<app-name>",                      // required
  "iconUrl": "<app-icon-url>",               // required
  "termsOfUseUrl": "<terms-of-use-url>",     // optional
  "privacyPolicyUrl": "<privacy-policy-url>" // optional
}

const dappMetadata = {
	manifestUrl:
		'https://localhost:5173/vite-tonconnect/tonconnect-manifest.json',
};

export const connector = new TonConnect(dappMetadata);