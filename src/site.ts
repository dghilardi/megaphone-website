export const base = import.meta.env.BASE_URL;
export const docs = `${base}docs/`;
export const docsPage = (id: string) => `${docs}${id}/`;
export const github = 'https://github.com/dghilardi/megaphone';
export const dockerCommand = 'docker run --rm -p 127.0.0.1:3000:3000 \\\n  -e MEGAPHONE_AGENT=main \\\n  -e MEGAPHONE_AGENT_WARMUP_SECS=0 \\\n  -e MEGAPHONE_ALLOW_CONSUMER_WRITE=false \\\n  dghila/megaphone:0.11.4';
