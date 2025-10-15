import { v4 as uuidv4 } from "uuid";

const CreateCodeVerify = () => {
  return uuidv4().replace(/-/g, "").substring(0, 25);
};

const CreateOrderId = () => {
  return Number(Math.floor(Math.random() * 900000) + 100000);
};

const CreateID = () => {
  return uuidv4();
};

export { CreateCodeVerify, CreateID, CreateOrderId };
