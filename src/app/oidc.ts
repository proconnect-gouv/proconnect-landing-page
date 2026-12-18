import { config } from "../config";
import { UserInfoResponse } from "openid-client";

async function buildOidcClient() {
  const client = await import("openid-client");
  const configOptions = config.ALLOW_INSECURE_REQUESTS
    ? { execute: [client.allowInsecureRequests] }
    : undefined;
  const proConnectConfig = await client.discovery(
    new URL(`${config.PC_BASE_URL}/.well-known/openid-configuration`),
    config.PC_CLIENT_ID,
    {
      scopes: config.PC_SCOPES,
      id_token_signed_response_alg: config.PC_ID_TOKEN_SIGNED_RESPONSE_ALG,
      userinfo_signed_response_alg: config.PC_USERINFO_SIGNED_RESPONSE_ALG,
    },
    client.ClientSecretPost(config.PC_CLIENT_SECRET),
    configOptions
  );

  return {
    buildAuthorizationUrl,
    authorizationCodeGrant,
    fetchUserInfo,
    buildEndSessionUrl,
    getSupportedAcrs,
  };

  function getSupportedAcrs(): string[] {
    return proConnectConfig.serverMetadata().acr_values_supported ?? [];
  }

  function buildAuthorizationUrl(params: {
    nonce: string;
    state: string;
    redirectUri: string;
    loginHint?: string;
    essentialAcrs?: string[];
  }) {
    return client
      .buildAuthorizationUrl(proConnectConfig, {
        nonce: params.nonce,
        state: params.state,
        redirect_uri: params.redirectUri,
        scope: config.PC_SCOPES,
        response_type: "code",
        ...(params.loginHint && { login_hint: params.loginHint }),
        claims: JSON.stringify({
          id_token: {
            amr: {
              essential: true,
            },
            ...(params.essentialAcrs && {
              acr: {
                essential: true,
                values: params.essentialAcrs,
              },
            }),
          },
        }),
      })
      .toString();
  }

  function authorizationCodeGrant(
    currentUrl: URL,
    params: {
      expectedNonce: string | undefined;
      expectedState: string | undefined;
    }
  ) {
    return client.authorizationCodeGrant(proConnectConfig, currentUrl, params);
  }

  function fetchUserInfo(
    access_token: string,
    sub: string
  ): Promise<
    UserInfoResponse & {
      usual_name?: string;
      siret?: string;
    }
  > {
    return client.fetchUserInfo(proConnectConfig, access_token, sub);
  }

  function buildEndSessionUrl(id_token_hint: string) {
    return client
      .buildEndSessionUrl(proConnectConfig, {
        id_token_hint,
        post_logout_redirect_uri: `${config.HOST_URL}/`,
      })
      .toString();
  }
}

export { buildOidcClient };
