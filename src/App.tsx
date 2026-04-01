import { useState } from 'react';
import { WORDS } from './data';
import './App.css';

export default function App() {
  const [wordIndex, setWordIndex] = useState(0);
  const [revealed, setRevealed] = useState(1);
  const [guess, setGuess] = useState("");
  const [gameOver, setGameOver] = useState(false);
  const [message, setMessage] = useState({ text: "", type: "" });

  const current = WORDS[wordIndex];

  const handleGuess = () => {
    if (gameOver || !guess.trim()) return;

    const normalizedGuess = guess.trim().toLowerCase();
    const targetWord = current.word.toLowerCase();

    if (normalizedGuess === targetWord) {
      setMessage({ text: "Acertou! A palavra era: " + current.word.toUpperCase(), type: "win" });
      setGameOver(true);
    } else if (revealed < 5) {
      setRevealed(r => r + 1);
      setMessage({ text: "Errou! Mais uma dica liberada.", type: "wrong" });
    } else {
      setMessage({ text: "Fim de jogo. A palavra era: " + current.word.toUpperCase(), type: "lose" });
      setGameOver(true);
    }

    setGuess("");
  };

  const nextWord = () => {
    setWordIndex(i => (i + 1) % WORDS.length);
    setRevealed(1);
    setGuess("");
    setGameOver(false);
    setMessage({ text: "", type: "" });
  };

  return (
    <div className="container">
      <div className="header">
        <h1>🕵️‍♂️ Jogo das 5 Dicas</h1>
        <p>Descubra a palavra secreta com o menor número de pistas.</p>
      </div>

      <div className="hints-card">
        <h3>Dicas liberadas ({revealed}/5)</h3>
        <ul className="hints-list">
          {current.hints.slice(0, revealed).map((hint, i) => (
            <li key={i} className="hint-item">
              <strong>{i + 1}.</strong> {hint}
            </li>
          ))}
        </ul>
      </div>

      <div className={`feedback ${message.type}`}>
        {message.text}
      </div>

      <div className="input-group">
        {!gameOver ? (
          <>
            <input
              type="text"
              value={guess}
              onChange={e => setGuess(e.target.value)}
              onKeyDown={e => e.key === "Enter" && handleGuess()}
              placeholder="Digite seu palpite..."
            />
            <button className="btn" onClick={handleGuess}>
              Chutar
            </button>
          </>
        ) : (
          <button className="btn btn-next" onClick={nextWord}>
            Jogar Próxima
          </button>
        )}
      </div>
    </div>
  );
}