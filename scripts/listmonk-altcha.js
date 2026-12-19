// Listmonk sign-up through /subscription/form with an Altcha answer.
// Source: ansible repo, roles/listmonk-captcha/files/altcha-subscribe.js.
// Tested against the pinned Listmonk image by scripts/tests/listmonk-captcha-test.sh.
// Sign-up forms copy these two functions; keep the copies in step.
//
// listmonkAltcha(base) fetches a challenge and returns the answer to send as
// the "altcha" form field. Each answer is valid once and for five minutes, so
// fetch a new one per submit. Start it early (on focus) so it is ready.
// listmonkAltchaStart(base) starts solving at once and returns a handle;
// listmonkAltchaTake(base, handle) returns that answer if it is under four
// minutes old and solved, otherwise solves a new one. Call Start on focus of
// the email field and Take on submit, then drop the handle.
// listmonkSubscribe(base, email, listUuids, altcha) posts the form and
// returns the HTTP status: 200 is a sign-up (or an existing subscriber added
// to the lists), 400 a bad email or a rejected answer.

async function listmonkAltcha(base) {
  const res = await fetch(base + '/api/public/captcha/altcha');
  if (!res.ok) throw new Error('captcha challenge: HTTP ' + res.status);
  const c = await res.json();
  const want = new Uint8Array(c.challenge.length / 2);
  for (let i = 0; i < want.length; i++) want[i] = parseInt(c.challenge.substr(i * 2, 2), 16);
  const enc = new TextEncoder();
  for (let n = 0; n <= c.maxNumber; n++) {
    const got = new Uint8Array(await crypto.subtle.digest('SHA-256', enc.encode(c.salt + n)));
    let same = got.length === want.length;
    for (let i = 0; same && i < got.length; i++) same = got[i] === want[i];
    if (same) {
      return btoa(JSON.stringify({
        algorithm: c.algorithm, challenge: c.challenge, number: n, salt: c.salt, signature: c.signature,
      }));
    }
  }
  throw new Error('captcha challenge: no answer up to ' + c.maxNumber);
}

function listmonkAltchaStart(base) {
  return { at: Date.now(), answer: listmonkAltcha(base).catch(() => null) };
}

async function listmonkAltchaTake(base, handle) {
  if (handle && Date.now() - handle.at < 240000) {
    const answer = await handle.answer;
    if (answer) return answer;
  }
  return listmonkAltcha(base);
}

async function listmonkSubscribe(base, email, listUuids, altcha) {
  const body = new URLSearchParams();
  body.set('email', email);
  for (const uuid of listUuids) body.append('l', uuid);
  body.set('altcha', altcha);
  const res = await fetch(base + '/subscription/form', { method: 'POST', body });
  return res.status;
}
