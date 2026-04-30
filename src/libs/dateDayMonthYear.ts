export const dateDayMonthYear = (date: any) => {
  const newDate = new Date(date);

  const day = newDate.getUTCDate();
  const month = newDate.getUTCMonth() + 1;
  const year = newDate.getUTCFullYear();

  return `${day}/${month}/${year}`;
};
