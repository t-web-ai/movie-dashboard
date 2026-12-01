import { readClient, writeClient } from "@/config/axios-config";
import { TALENT } from "@/config/constant";
import type { TalentCreateInput, TalentUpdateInput } from "@/schemas/talent-schema";
import type { SuccessResponse } from "@/types/response";
import type { GetAllTalentsParams, GetAllTalentsResponse, GetSingleTalentResponse } from "@/types/talent";

export async function getSingleTalent(id: string) {
  const response = await readClient.get<GetSingleTalentResponse>(`${TALENT}/${id}`);
  return response.data;
}

export async function getAllTalents(getAllTalentsParams: GetAllTalentsParams) {
  const response = await readClient.get<GetAllTalentsResponse>(TALENT, {
    params: getAllTalentsParams,
  });
  return response.data;
}

function buildTalentFormData(payload: TalentCreateInput | TalentUpdateInput) {
  const talentFormData = new FormData();
  if (payload.name) talentFormData.append("name", payload.name);
  if (payload.image) talentFormData.append("image", payload.image);
  return talentFormData;
}

export async function createTalent(talentCreateInput: TalentCreateInput) {
  const response = await writeClient.post<SuccessResponse>(TALENT, buildTalentFormData(talentCreateInput), {
    headers: {
      "Content-Type": "multipart/form-data",
    },
  });
  return response.data;
}

export async function updateTalent(talentUpdateInput: TalentUpdateInput) {
  const response = await writeClient.put<SuccessResponse>(
    `${TALENT}/${talentUpdateInput.id}`,
    buildTalentFormData(talentUpdateInput),
    {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    },
  );
  return response.data;
}

export async function deleteTalent(id: string) {
  const response = await writeClient.delete<SuccessResponse>(`${TALENT}/${id}`);
  return response.data;
}
