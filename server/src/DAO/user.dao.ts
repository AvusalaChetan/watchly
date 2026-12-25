import userModel from "../models/user.model.js";

export async function findUserByEmail(email: string) {
  return await userModel.findOne({email});
}
