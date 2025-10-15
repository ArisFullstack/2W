import bcrypt from "bcryptjs";

const SALT_ROUNDS = 10;

const hashPassword = async (password: string) => {
  const hashedPassword = await bcrypt.hash(password, SALT_ROUNDS);
  return hashedPassword;
};

const comparePassword = async (password: string, hashedPassword: string | null) => {
  return bcrypt.compare(password, hashedPassword || "");
};

export { hashPassword, comparePassword };
