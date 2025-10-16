import { BrowserRouter } from "react-router-dom";
import { createRoot } from 'react-dom/client'
import { App } from './App.tsx'
import { store } from "./redux/state.ts";

const root = createRoot(document.getElementById('root')!);

const rerenderEntireTree = (state) => {
  root.render(
    <BrowserRouter>
      <App state={state} dispatch={store.dispatch.bind(store)}/>
    </BrowserRouter>
  );
};

rerenderEntireTree(store.getState());

store.subscribe(rerenderEntireTree);
