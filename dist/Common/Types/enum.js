export var GenderEnum;
(function (GenderEnum) {
    GenderEnum["MALE"] = "male";
    GenderEnum["FEMALE"] = "female";
})(GenderEnum || (GenderEnum = {}));
export var ProvidersEnum;
(function (ProvidersEnum) {
    ProvidersEnum["SYSTEM"] = "system";
    ProvidersEnum["GOOGLE"] = "google";
})(ProvidersEnum || (ProvidersEnum = {}));
export var RoleEnum;
(function (RoleEnum) {
    RoleEnum["USER"] = "user";
    RoleEnum["ADMIN"] = "admin";
})(RoleEnum || (RoleEnum = {}));
export var TokenTypeEnum;
(function (TokenTypeEnum) {
    TokenTypeEnum["ACCESS_TOKEN"] = "access_token";
    TokenTypeEnum["REFRESH_TOKEN"] = "refresh_token";
})(TokenTypeEnum || (TokenTypeEnum = {}));
// seconds
export const emailOTPExpiration = 300;
export const allowedExtension = {
    image: ["png", "jpeg"],
    video: ["mp4"],
    application: ["xlsx", "pdf"],
};
export var FollowStatusEnum;
(function (FollowStatusEnum) {
    FollowStatusEnum["PENDING"] = "pending";
    FollowStatusEnum["ACCEPTED"] = "accepted";
})(FollowStatusEnum || (FollowStatusEnum = {}));
