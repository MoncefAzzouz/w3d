import React, { useState } from 'react'
import Game from './Game'
import WWEGame from './WWEGame'
import './App.css'

function App() {
    const [currentView, setCurrentView] = useState('HUB')

    return (
        <div className="App">
            {currentView === 'HUB' && (
                <div className="hub-menu">
                    <h1>Game Hub</h1>
                    <div className="hub-grid">
                        <button onClick={() => setCurrentView('SPIDEY')}>Venom's Hunt (Spider-Man)</button>
                        <button onClick={() => setCurrentView('WWE')}>WWE Showdown</button>
                    </div>
                </div>
            )}
            {currentView === 'SPIDEY' && (
                <>
                    <button className="back-btn" onClick={() => setCurrentView('HUB')}>Back to Hub</button>
                    <Game />
                </>
            )}
            {currentView === 'WWE' && (
                <>
                    <button className="back-btn" onClick={() => setCurrentView('HUB')}>Back to Hub</button>
                    <WWEGame />
                </>
            )}
        </div>
    )
}

export default App
