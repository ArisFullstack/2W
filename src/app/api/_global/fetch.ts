import { BadRequestException } from "@/common/res/error.response";

const fetchApi = async (url: string, options: RequestInit): Promise<any> => {
  const response: Response = await fetch(url, options);
  if (!response.ok) {
    throw new BadRequestException(`HTTP error: ${response.status}`);
  }
  return response.json();
};

export default fetchApi;
