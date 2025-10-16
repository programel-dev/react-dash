import { useEffect, useState } from "react";
import type { GroupType } from "../../types/group.ts";

export const GroupList = (props) => {
  const [groups, setGroups] = useState(Array<GroupType>());

  useEffect(() => {
    setTimeout(() => {
      setGroups(props.groups);
    }, 2000);
  }, []);


  return (
    <div>
      <h1>Groups</h1>
      <ul>{props.groups.map((group) => (
        <li key={group.id}>
          {group.name}
        </li>
      ))}</ul>
    </div>
  );
}
