import type { InferSchemaType,  HydratedDocument} from "mongoose";
import type { userSechema } from "../models/user.model.js";

export type User = InferSchemaType<typeof userSechema>
export type UserDoc = HydratedDocument<User>