export const getAllEnumValues = (enumObj: any) => {
  return Object.keys(enumObj)
    .filter((key) => isNaN(Number(enumObj[key])))
    .map((key) => `${key} - ${enumObj[key]}`)
    .join(', ')
}
