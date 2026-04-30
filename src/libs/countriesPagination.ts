export const countriesPagination = (
  countries: any[],
  page: number = 1
): { data: any[]; currentPage: number; pageSize: number; count: number } => {
  const pageSize = 18;
  return {
    count: countries.length,
    data: getPage(countries, pageSize, page),
    currentPage: page,
    pageSize,
  };
};

function getPage(array: any[], pageSize: number, pageNumber: number) {
  const startIndex = (pageNumber - 1) * pageSize;
  const endIndex = startIndex + pageSize;
  return array.slice(startIndex, endIndex);
}
