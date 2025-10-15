import pick from "lodash/pick";

const lodashPick = (fields: string[], object: any) => {
  return pick(object, fields);
};

export { lodashPick };
