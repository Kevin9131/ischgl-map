// Cloudflare Worker that starts the "Lift & piste status" GitHub workflow every 15 minutes.
// GitHub's own schedule is best-effort and in practice ran only 1-2 times a day;
// Cloudflare cron triggers fire on time. Needs the secret GITHUB_TOKEN (fine-grained token,
// repo Kevin9131/ischgl-map only, permission "Actions: Read and write").
export default {
  async scheduled(event, env, ctx) {
    const r = await fetch(
      'https://api.github.com/repos/Kevin9131/ischgl-map/actions/workflows/lift-status.yml/dispatches',
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.GITHUB_TOKEN}`,
          Accept: 'application/vnd.github+json',
          'User-Agent': 'ischgl-lift-status-cron',
        },
        body: JSON.stringify({ ref: 'main' }),
      },
    );
    if (r.status !== 204) throw new Error(`GitHub dispatch failed: ${r.status} ${await r.text()}`);
  },
};
