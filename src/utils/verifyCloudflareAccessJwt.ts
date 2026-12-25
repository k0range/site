import { env } from "cloudflare:workers";
import { createRemoteJWKSet, jwtVerify } from "jose";

const teamDomain = env.CLOUDFLARE_ACCESS_TEAM_DOMAIN;
const aud = env.CLOUDFLARE_ACCESS_AUD;
const JWKS = createRemoteJWKSet(new URL(`${teamDomain}/cdn-cgi/access/certs`));

export async function verifyCloudflareAccessJwt(token: string) {
  const { payload } = await jwtVerify(token, JWKS, {
    algorithms: ["RS256"],
    issuer: teamDomain,
    audience: aud,
    requiredClaims: ["exp"],
  });
  return payload;
}
