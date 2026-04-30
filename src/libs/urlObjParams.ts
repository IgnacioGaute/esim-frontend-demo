/* eslint-disable no-prototype-builtins */
export const urlObjParams = (obj?: any) => {
  const params = [];

  if (!obj) return null;

  for (let key in obj) {
    if (obj.hasOwnProperty(key)) {
      params.push(`${encodeURIComponent(key)}=${encodeURIComponent(obj[key])}`);
    }
  }
  return params.join('&');
};
