const INITIALED_SUCCESS = 'INITIALED_SUCCESS';

export type InitialStateType = {
  initialed: boolean;
}

export type InitialedSuccessActionType = {
  type: typeof INITIALED_SUCCESS;
}

export type ActionType = {
  type: never;
}

export type DispatchType = (arg0: InitialedSuccessActionType) => void;

const initialState: InitialStateType = {
  initialed: false,
}

const appReducer = (state: InitialStateType = initialState, action: ActionType): InitialStateType => {
  switch (action.type) {
    case INITIALED_SUCCESS:
      return {
        ...state,
        initialed: true,
      }
    default:
      return state;
  }
}

export const initialedSuccess = (): InitialedSuccessActionType => ({type: INITIALED_SUCCESS});

export const initialApp = () => (dispatch: DispatchType) => {
  dispatch(initialedSuccess());
}

export default appReducer;
