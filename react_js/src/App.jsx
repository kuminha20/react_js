import { useState } from 'react'
import './App.css'

function App() {
  const [altura, setAltura] = useState('')
  const [peso, setPeso] = useState('')
  const [imc, setImc] = useState(null)
  const [classificacao, setClassificacao] = useState('')
  const [erro, setErro] = useState('')

  function calcularIMC(e) {
    e.preventDefault()
    let h = parseFloat(String(altura).replace(',', '.'))
    const w = parseFloat(String(peso).replace(',', '.'))
    if (!(h > 0) || !(w > 0)) {
      setErro('Informe altura (m) e peso (kg) válidos.')
      setImc(null)
      setClassificacao('')
      return
    }
    // Se usuário informar altura em centímetros (ex: 175), converte para metros
    if (h > 10) h = h / 100
    setErro('')
    const valor = w / (h * h)
    setImc(valor)
    if (valor < 18.5) setClassificacao('Abaixo do peso')
    else if (valor < 25) setClassificacao('Peso normal')
    else if (valor < 30) setClassificacao('Sobrepeso')
    else setClassificacao('Obesidade')
  }

  function limpar() {
    setAltura('')
    setPeso('')
    setImc(null)
    setClassificacao('')
    setErro('')
  }

  return (
    <div className="bmi-container">
      <h1>Calculadora de IMC</h1>
      <form onSubmit={calcularIMC} className="bmi-form">
        <label>
          Altura (m)
          <input
            type="number"
            step="0.01"
            min="0"
            placeholder="ex: 1.75 ou 175"
            value={altura}
            onChange={(e) => setAltura(e.target.value)}
          />
        </label>

        <label>
          Peso (kg)
          <input
            type="number"
            step="0.1"
            min="0"
            placeholder="ex: 70"
            value={peso}
            onChange={(e) => setPeso(e.target.value)}
          />
        </label>

        <div className="actions">
          <button type="submit">Calcular</button>
          <button type="button" onClick={limpar} className="secondary">
            Limpar
          </button>
        </div>
      </form>

      {erro && <p className="error">{erro}</p>}

      {imc !== null && (
        <div className="result">
          <p>
            <strong>IMC:</strong> {imc.toFixed(2)}
          </p>
          <p>
            <strong>Classificação:</strong> {classificacao}
          </p>
        </div>
      )}
    </div>
  )
}

export default App
