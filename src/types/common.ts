import type { UserType } from "./user.ts";
import type { GroupType } from "./group.ts";

export type State = {
  users: Array<UserType>
  groups: Array<GroupType>
  addUser?: (user: UserType) => void
  addGroup?: (user: GroupType) => void
};
