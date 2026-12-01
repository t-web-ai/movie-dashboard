import type { Pagination } from "./pagination";

export type GetAllTalentsParams = {
  page?: number;
  limit?: number;
  search?: string;
};

export type GetSingleTalentResponse = {
  success: boolean;
  message: string;
  data: {
    talent: Talent;
    fileLocation: {
      talent: string;
    };
  };
};

export type GetAllTalentsResponse = {
  success: boolean;
  message: string;
  data: {
    talents: Talent[];
    pagination: Pagination & {
      fileLocation: {
        talent: string;
      };
    };
  };
};

export type Talent = {
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
  image: {
    file: string;
    fileId: string;
  };
};
