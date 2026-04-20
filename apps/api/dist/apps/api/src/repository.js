import { cloneSeedExperts } from '@challenge/fixtures';
export class ExpertRepository {
    experts;
    constructor(seedExperts = cloneSeedExperts()) {
        this.experts = seedExperts;
    }
    listAll() {
        return this.experts.map((expert) => ({
            ...expert,
            reviewFlag: expert.reviewFlag ? { ...expert.reviewFlag } : null,
        }));
    }
    listByReviewStatus(reviewStatus) {
        const experts = this.listAll();
        switch (reviewStatus) {
            case 'open':
                return experts.filter((expert) => expert.reviewFlag === null);
            case 'flagged':
                return experts.filter((expert) => expert.reviewFlag !== null);
            case 'all':
            default:
                return experts;
        }
    }
    flagExpert(expertId, payload) {
        const expert = this.experts.find((candidate) => candidate.id === expertId);
        if (!expert) {
            return null;
        }
        expert.reviewFlag = {
            reason: payload.reason,
            flaggedBy: payload.flaggedBy,
            flaggedAt: new Date().toISOString(),
        };
        return {
            ...expert,
            reviewFlag: expert.reviewFlag ? { ...expert.reviewFlag } : null,
        };
    }
}
