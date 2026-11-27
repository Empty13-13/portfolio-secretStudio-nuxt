const numFormatter = (value: string | number | bigint) => {
  return new Intl.NumberFormat("ru", {
    minimumIntegerDigits: 2,
    useGrouping: false,
  }).format(value);
};

export default numFormatter;
