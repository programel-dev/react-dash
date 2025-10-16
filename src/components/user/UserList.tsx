import { addUserActionCreator } from "../../redux/state.ts";

export const UserList = (props) => {

  const addNewUser = () => {
    props.dispatch(addUserActionCreator({id: props.users.length + 1, name: `User ${props.users.length + 1}`}));
  };

  return (
    <div>
      <h1>Users</h1>
      <ul>{props.users.map((user) => <li key={user.id}>{user.name}</li>)}</ul>
      <span className={'link'} onClick={addNewUser}>
        Add user
      </span>
    </div>
  );
}

/*const [users, setUsers] = useState(Array<UserType>());
 useEffect(() => {
   setTimeout(() => {
     setUsers([
       {id: 1, name: 'User 1'},
       {id: 2, name: 'User 2'},
     ]);
   }, 2000);
 }, []);*/
