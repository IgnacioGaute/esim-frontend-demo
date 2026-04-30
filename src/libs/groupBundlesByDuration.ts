import { Bundle } from '~/types/bundle';

export const groupBundlesByDuration = (data: Bundle[]) => {
  const groupByDuration = data.reduce((acc: any, obj: any) => {
    const isUnlimited = obj.unlimited;
    const isLongDuration = obj.groups?.includes('Standard Long Duration');

    if (!acc['unlimited']) acc['unlimited'] = [];
    if (!acc['limited']) acc['limited'] = [];
    if (!acc['long_duration']) acc['long_duration'] = [];
    if (!acc['all']) acc['all'] = [];

    acc['all'].push(obj);

    if (isUnlimited) {
      acc['unlimited'].push(obj);
    } else if (isLongDuration) {
      acc['long_duration'].push(obj);
    } else {
      acc['limited'].push(obj);
    }

    return acc;
  }, {});

  const order: any = {
    unlimited: 1,
    limited: 2,
    long_duration: 3,
    all: 4,
  };

  const groupedArray = Object.keys(groupByDuration)
    .map(key => ({ duration: key, bundles: groupByDuration[key] }))
    .sort((a: any, b: any) => order[a.duration] - order[b.duration]);

  return groupedArray.map(item => {
    if (item.duration === 'unlimited') {
      return {
        ...item,
        bundles: Array.from(
          item.bundles
            .reduce((map: any, bundle: any) => {
              const duration = bundle.duration;
              const existing = map.get(duration);
              if (!existing || parseFloat(bundle.price) < parseFloat(existing.price)) {
                map.set(duration, bundle);
              }
              return map;
            }, new Map())
            .values()
        ).sort((a: any, b: any) => parseInt(a.duration) - parseInt(b.duration)),
      };
    }

    if (item.duration === 'limited' || item.duration === 'long_duration') {
      return {
        ...item,
        bundles: [...item.bundles].sort((a: any, b: any) => {
          if (a.dataAmount !== b.dataAmount) return parseInt(a.dataAmount) - parseInt(b.dataAmount);
          if (a.duration !== b.duration) return parseInt(a.duration) - parseInt(b.duration);
          return parseFloat(a.price) - parseFloat(b.price);
        }),
      };
    }

    return item;
  });
};
