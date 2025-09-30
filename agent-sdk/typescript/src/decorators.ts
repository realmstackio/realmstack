export function RealmAgent(manifest: AgentManifest) {
  return function (constructor: Function) {
    constructor.prototype._openrealm = manifest;
  };
}

export function ResourceClaims(claims: ResourceClaim[]) {
  return function (target: any, propertyKey: string) {
    target._resourceClaims = claims;
  };