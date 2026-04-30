export const airtimeEsimCompatibleEndpoint = (() => {
  const base = (process.env.NEXT_PUBLIC_BASE_URL_ENDPOINT ?? "").replace(/\/+$/, "");
  return `${base}/resellers/public/esim-devices`;
})();
