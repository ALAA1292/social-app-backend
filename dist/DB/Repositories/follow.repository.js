import mongoose, {} from "mongoose";
import { FollowStatusEnum } from "../../Common/Types/enum.js";
import Follow from "../models/follow.model.js";
import BaseRepository from "./base.repository.js";
export default class FollowRepository extends BaseRepository {
    constructor() {
        super(Follow);
    }
    findRelation(followerId, followingId) {
        return this.findOneDocument({ followerId, followingId });
    }
    findOneAndDeleteRelation(followerId, followingId, status) {
        return this.model.findOneAndDelete({ followerId, followingId, ...(status && { status }) });
    }
    countFollowers(userId) {
        return this.model.countDocuments({ followingId: userId, status: FollowStatusEnum.ACCEPTED });
    }
    countFollowing(userId) {
        return this.model.countDocuments({ followerId: userId, status: FollowStatusEnum.ACCEPTED });
    }
    // used when an account becomes public: every waiting request is accepted
    acceptAllPending(userId) {
        return this.model.updateMany({ followingId: userId, status: FollowStatusEnum.PENDING }, { status: FollowStatusEnum.ACCEPTED });
    }
    // "people followed by the people I follow", ranked by how many of them follow the person
    suggestFriendsOfFriends(followingIds, excludedIds, limit) {
        return this.model.aggregate([
            {
                $match: {
                    followerId: { $in: followingIds },
                    followingId: { $nin: excludedIds },
                    status: FollowStatusEnum.ACCEPTED,
                },
            },
            { $group: { _id: "$followingId", mutuals: { $sum: 1 } } },
            { $sort: { mutuals: -1 } },
            { $limit: limit },
        ]);
    }
}
export const toObjectId = (id) => new mongoose.Types.ObjectId(String(id));
