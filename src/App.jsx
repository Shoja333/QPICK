import { createContext, useState } from 'react'
import Home from './components/Home.jsx'

export const Context = createContext()
function App() {
	const [theme, setTheme] = useState('light')
	const [lang, setLang] = useState('ru')
	return (
		<>
			<Context.Provider value={{ theme, setTheme, lang, setLang }}>
				<Home />
			</Context.Provider>
		</>
	)
}

export default App
