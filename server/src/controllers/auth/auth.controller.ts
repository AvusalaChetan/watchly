import bcrypt from "bcryptjs";
import crypto from "crypto";
import type {Request, RequestHandler, Response} from "express";
import {findOneOtpByEmail, resetOtpAttempts} from "../../DAO/otp.dao.js";
import {findUserByEmail} from "../../DAO/user.dao.js";
import otpModel from "../../models/otp.model.js";
import userModel from "../../models/user.model.js";
import {sendEmail} from "../../services/mail/otp.service.js";
import type {UserDoc} from "../../types/user.types.js";
import {
  genAccessToken,
  genRefreshToken,
  readRefreshToken,
} from "../../utils/auth.utils.js";
import {genHashOTP, genOtp, getMailTemplate} from "../../utils/otp.utils.js";
import {tryCatch} from "../../utils/tryCatch.js";

interface LoginBody {
  username: string;
  email: string;
}
interface registerBody extends LoginBody {
  password: string;
}

const register: RequestHandler = tryCatch(
  async (req: Request<{}, {}, registerBody>, res: Response) => {
    const {username, password} = req.body;
    const email = req.body.email.trim().toLowerCase();

    let user: UserDoc | null = await findUserByEmail(email);

    if (user && user?.isVerified) {
      return res.status(409).json({
        success: false,
        message: "user already exist with that email",
        errors: [
          {field: "email", message: "user already exist with that email"},
        ],
      });
    }

    const passwordHash = await bcrypt.hash(password, 12);

    if (user) {
      user.set({username, passwordHash});
      await user.save();
    } else {
      user = await userModel.create({username, email, passwordHash});
    }

    const otpDoc = await findOneOtpByEmail(user.email);
    const otp = genOtp();
    const mailTemplate = getMailTemplate(otp);

    const HashedOtp = genHashOTP(otp);

    if (!otpDoc) {
      await otpModel.create({
        email,
        user: user._id,
        otpHash: HashedOtp,
      });
    } else {
      await resetOtpAttempts(email, HashedOtp);
    }

    await sendEmail(
      user.email,
      "Verify your email",
      "Your OTP is: " + otp,
      mailTemplate,
    );

    res.status(201).json({
      success: true,
      message: `OTP sent to your email. Please verify your account.`,
      data: {
        user: {
          name: user.username,
          email: user.email,
          role: user.role,
          id: user._id,
        },
      },
    });
  },
);

const verifyEmail: RequestHandler = tryCatch(async (req, res) => {
  const {otp, email} = req.body;

  console.log(typeof otp, otp, email);

  const otpHash = genHashOTP(otp);
  const otpDoc = await otpModel.findOneAndUpdate(
    {email, expiresAt: {$gt: new Date()}, attempts: {$lt: 5}},
    {$inc: {attempts: 1}},
    {returnDocument: "after"},
  );

  console.log(otpDoc);
  if (!otpDoc || otpDoc.otpHash !== otpHash) {
    return res.status(400).json({success: false, message: "Invalid OTP"});
  }

  const user: UserDoc | null = await userModel.findByIdAndUpdate(otpDoc.user, {
    isVerified: true,
  });

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "user not exist",
    });
  }

  await otpModel.deleteMany({
    user: otpDoc.user,
  });

  const accessToken = genAccessToken({userId: user.id, role: user.role});
  const refreshToken = genRefreshToken({userId: user.id, role: user.role});

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(201).json({
    success: true,
    message: `account is successfully created with this name ${user.username} and email ${email} `,
    data: {
      user: {
        name: user?.username,
        email: user.email,
        role: user.role,
        id: user._id,
      },
      accessToken,
    },
  });
});

const resendOtp: RequestHandler = tryCatch(async (req, res) => {
  const {email} = req.body;
  const user = await userModel.findOne({email, isVerified: false});

  if (!user) {
    return res
      .status(400)
      .json({message: "user not found or already verified"});
  }

  const newOtp = genOtp();
  const mailTemplate = getMailTemplate(newOtp);
  const otpHash = genHashOTP(newOtp);

  await resetOtpAttempts(email, otpHash);
  await sendEmail(
    user.email,
    "Verify your email",
    "Your OTP is: " + newOtp,
    mailTemplate,
  );
  res.json({message: "OTP sent"});
});

const login = tryCatch(async (req: Request, res: Response) => {
  const {email, password} = req.body;

  const user = await userModel.findOne({email});
  if (!user) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const isPasswordMatch = await bcrypt.compare(password, user.passwordHash);

  if (!isPasswordMatch) {
    return res.status(401).json({
      success: false,
      message: "Invalid email or password",
    });
  }

  const accessToken = genAccessToken({userId: user.id, role: user.role});
  const refreshToken = genRefreshToken({userId: user.id, role: user.role});

  user.refreshToken = refreshToken;
  await user.save();

  res.cookie("refreshToken", refreshToken, {
    httpOnly: true,
    // secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  res.status(200).json({
    success: true,
    message: "Login successful",
    data: {
      user: {
        name: user.username,
        email: user.email,
        role: user.role,
        id: user._id,
      },
      accessToken,
    },
  });
});

const logout = tryCatch(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(400).json({
      success: false,
      message: "there is no refresh token",
    });
  }
  const decode = readRefreshToken(refreshToken);

  const {userId} = decode;
  const user = await userModel.findById(userId);

  if (!user) {
    return res.status(404).json({
      success: false,
      message: "user with that id not found ",
    });
  }

  user.refreshToken = null;
  await user.save();

  res.clearCookie("refreshToken", {httpOnly: true, sameSite: "strict"});

  return res.status(200).json({
    success: true,
    message: "logout successfully",
  });
});

const refreshToken = tryCatch(async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken;

  if (!refreshToken) {
    return res.status(401).json({
      success: false,
      message: "no refresh token",
    });
  }

  const {userId} = readRefreshToken(refreshToken);

  const user = await userModel.findById(userId);
  if (!user) {
    return res.status(404).json({
      message: "user not found with refresh token",
      success: false,
    });
  }

  if (refreshToken !== user?.refreshToken) {
    await userModel.findOneAndUpdate(
      {_id: user?._id},
      {
        refreshToken: null,
      },
    );
    return res.status(401).json({
      message: "refresh token mismatch",
      success: false,
    });
  }

  const accessToken = genAccessToken({userId: user.id, role: user.role});
  const newRefreshToken = genRefreshToken({userId: user.id, role: user.role});

  await userModel.findOneAndUpdate(
    {_id: user._id},
    {
      refreshToken: newRefreshToken,
    },
  );

  res.cookie("refreshToken", newRefreshToken, {
    httpOnly: true,
    sameSite: "strict",
    maxAge: 7 * 24 * 60 * 60 * 1000,
  });

  return res.status(200).json({
    messge: "Token rotated sccessfully",
    data: {
      user: {
        email: user.email,
        name: user.username,
        id: user._id,
        role: user.role,
      },
      accessToken,
    },
  });
});

const getMe = tryCatch(async (req: Request, res: Response) => {
  if (!req.user) {
    return res.status(401).json({
      success: false,
      message: "Not authenticated",
    });
  }
  const {userId, role} = req.user;

  const user = await userModel
    .findById(userId)
    .select("-passwordHash  -refreshToken");

  res.status(200).json({
    success: true,
    message: "User data featch successfully",
    data: {
      user,
    },
  });
});

export {getMe, login, logout, refreshToken, register, resendOtp, verifyEmail};
