import { readClient, writeClient } from "@/config/axios-config";
import { GENRE } from "@/config/constant";
import type { GenreCreateInput, GenreUpdateInput } from "@/schemas/genre-schema";
import type { GetAllGenresParams, GetAllGenresResponse, GetSingleGenreResponse } from "@/types/genre";
import type { SuccessResponse } from "@/types/response";

export async function getSingleGenre(id: string) {
  const response = await readClient.get<GetSingleGenreResponse>(`${GENRE}/${id}`);
  return response.data;
}

export async function getAllGenres(getAllGenresParams: GetAllGenresParams) {
  const response = await readClient.get<GetAllGenresResponse>(GENRE, {
    params: getAllGenresParams,
  });
  return response.data;
}

export async function createGenre(genreCreateInput: GenreCreateInput) {
  const response = await writeClient.post<SuccessResponse>(GENRE, genreCreateInput);
  return response.data;
}

export async function updateGenre(genreUpdateInput: GenreUpdateInput) {
  const response = await writeClient.put<SuccessResponse>(`${GENRE}/${genreUpdateInput.id}`, {
    name: genreUpdateInput.name,
  });
  return response.data;
}

export async function deleteGenre(id: string) {
  const response = await writeClient.delete<SuccessResponse>(`${GENRE}/${id}`);
  return response.data;
}
