const { CLOUDFLARE_API_TOKEN: token, CLOUDFLARE_ACCOUNT_ID: account } = process.env;
if (!token || !account) throw new Error('Missing Cloudflare deployment secrets.');

const response = await fetch(`https://api.cloudflare.com/client/v4/accounts/${encodeURIComponent(account)}/pages/projects/mora-mora`, {
  headers: { Authorization: `Bearer ${token}` },
});
if (!response.ok) throw new Error(`Cloudflare project lookup failed (HTTP ${response.status}).`);
const data = await response.json();
if (!data.success || data.result?.production_branch !== 'main') {
  throw new Error('Cloudflare Pages production branch must be configured as main before deploying.');
}
console.log('Cloudflare Pages production branch verified: main.');
