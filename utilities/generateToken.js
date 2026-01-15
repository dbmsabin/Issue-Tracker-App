import jwt from "jsonwebtoken";

export default function generateToken(_id) {
  const token = jwt.sign({ _id }, "myjwtsecretkey", { expiresIn: "2d" });
  return token;
}
