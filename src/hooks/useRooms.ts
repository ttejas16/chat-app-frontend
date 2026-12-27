import { useQuery } from "@tanstack/react-query";
import { getRooms } from "../api/room.api";

export function useRooms() {
  return useQuery({
    queryKey: ["rooms"],
    queryFn: () => getRooms(),
    refetchOnWindowFocus: false
  })
}
