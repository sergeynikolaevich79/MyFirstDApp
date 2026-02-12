import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'

import React from 'react'
import ReactDOM from 'react-dom/client'
import { RecoilRoot } from 'recoil';

//createRoot(document.getElementById('root')!).render(
 // <StrictMode>
  //  <App />
 // </StrictMode>,
//)

ReactDOM.createRoot(document.getElementById('root') as HTMLElement).render(
  <RecoilRoot>
  	<React.StrictMode>
		<App />
  	</React.StrictMode>
  </RecoilRoot>,
)