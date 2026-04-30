export const GTM_ID = 'GTM-NHNVS43G';

export const pageview = (url: any) => {
  window.dataLayer.push({
    event: 'pageview',
    page: url,
  });
};
