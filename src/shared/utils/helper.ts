export function generateFakeJWT(data: string) {
  return btoa(JSON.stringify(data));
}
