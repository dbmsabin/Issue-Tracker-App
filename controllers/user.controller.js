import User from "../models/User.js";
import generateToken from "../utilities/generateToken.js";

export const register = async (req, res) => { //async await as we are dealing with DB operations
  const { name, email, password, role } = req.body; //destructure the request body

  const foundUser = await User.findOne({ email });
  if (foundUser)
    return res.status(400).send({ error: "User already registered!" });

  const user = await User.create({ name, email, password, role }); //create a new user document in the DB
  res.status(201).send({
    message: "User registered",
    user: {
      name: user.name, //name is from the schema and user.name is from the created user document
      email: user.email,
      role: user.role,
    },
  });
};
export const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await User.findOne({ email });
  if (!user) {
    return res.status(404).send({ error: "User not found" });
  }
  const isMatch = await user.comparePassword(password);
  if (isMatch) {
    const token = generateToken(user._id);
    res.send({
      message: "Login successful",
      token,
      user: {
        name: user.name,
        email: user.email,
        role: user.role,
      },
    });
  } else {
    res.status(401).send({ error: "Invalid credentials" });
  }
};
