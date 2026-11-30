export enum GenderEnum {
  MALE = "male",
  FEMALE = "female",
}

export enum ProvidersEnum {
  SYSTEM = "system",
  GOOGLE = "google",
}

export enum RoleEnum {
  USER = "user",
  ADMIN = "admin",
}

export enum TokenTypeEnum {
  ACCESS_TOKEN = "access_token",
  REFRESH_TOKEN = "refresh_token",
}

// seconds
export const emailOTPExpiration = 300;

export const allowedExtension = {
  image: ["png", "jpeg"],
  video: ["mp4"],
  application: ["xlsx", "pdf"],
} as const;

export enum FollowStatusEnum {
  PENDING = "pending",
  ACCEPTED = "accepted",
}

