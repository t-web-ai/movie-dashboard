import type { Pagination } from "./pagination";

export type GetAllGenresParams = {
  page?: number;
  limit?: number;
  search?: string;
};

export type GetAllGenresResponse = {
  success: boolean;
  message: string;
  data: {
    genres: Genre[];
    pagination: Pagination;
  };
};

export type GetSingleGenreResponse = {
  success: boolean;
  message: string;
  data: {
    genre: Genre;
  };
};

export type Genre = {
  _id: string;
  name: string;
  createdAt: string;
  updatedAt: string;
};
