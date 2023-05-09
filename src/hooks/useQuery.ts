import { useRouter } from "next/router";

export default function useQuery(key: string) {
  const { query } = useRouter();
  return (typeof query[key] === "string" ? query[key] : "") as string;
}
