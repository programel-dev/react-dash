import type { UserType } from "../types/user.ts";
import type { GroupType } from "../types/group.ts";

const users: Array<UserType> = [
  {id: 1, name: "John"},
  {id: 2, name: "Jane"},
  {id: 3, name: "Serg"},
  {id: 4, name: "Olcha"},
];

const groups: Array<GroupType> = [
  {id: 1, name: "Group 1"},
  {id: 2, name: "Group 2"},
  {id: 3, name: "Group 3"},
  {id: 4, name: "Group 4"},
];

export const store = {
  _state: {
    users,
    groups,
  },
  _callSubscriber() {
    console.log('rerender')
  },
  _addUser(user) {
    this._state.users.push(user);
    this._callSubscriber(this._state);
  },
  _addGroup(group) {
    this._state.groups.push(group);
    this._callSubscriber(this._state);
  },

  getState() {
    return this._state;
  },
  subscribe(observer) {
    this._callSubscriber = observer;
  },

  dispatch(action) {
    if (action.type === 'ADD_USER') {
      this._addUser(action.user);
    } else if (action.type === 'ADD_GROUP') {
      this._addGroup(action.group);
    } else {
      throw Error('Action type not found');
    }
  },
}

export const addUserActionCreator = (user) => {
  return {type: "ADD_USER", user};
};
