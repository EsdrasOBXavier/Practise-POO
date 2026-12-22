import { useEffect, useState } from 'react'

interface OlaResponse {
  mensagem: string
  status: string
}

function App() {
  const [dados, setDados] = useState<OlaResponse | null>(null)
  const [erro, setErro] = useState<string | null>(null)
  const [carregando, setCarregando] = useState(true)

  useEffect(() => {
    fetch('/api/ola')
      .then((resposta) => {
        if (!resposta.ok) {
          throw new Error('HTTP ' + resposta.status)
        }
        return resposta.json() as Promise<OlaResponse>
      })
      .then((json) => setDados(json))
      .catch((e: unknown) => {
        setErro(e instanceof Error ? e.message : 'Erro desconhecido')
      })
      .finally(() => setCarregando(false))
  }, [])

  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 p-8 text-slate-100">
      <div className="w-full max-w-xl space-y-6 text-center">
        <h1 className="text-4xl font-bold tracking-tight">Practise-POO</h1>
        {carregando && <p className="animate-pulse text-slate-400">Carregando...</p>}
        {erro && (
          <p className="rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-red-400">
            Erro ao chamar o backend: {erro}
          </p>
        )}
        {dados && (
          <div className="rounded-2xl border border-slate-700 bg-slate-900 p-8 shadow-xl">
            <p className="text-2xl font-semibold">{dados.mensagem}</p>
            <p className="mt-2 text-sm tracking-widest text-emerald-400 uppercase">
              Status: {dados.status}
            </p>
          </div>
        )}
      </div>
    </main>
  )
}

export default App
