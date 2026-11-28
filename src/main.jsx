import { render } from 'preact'
import { initBugsink } from './utils/bugsink'
import './styles/index.css'
import { App } from './App.jsx'

initBugsink()

render(<App />, document.getElementById('app'))
