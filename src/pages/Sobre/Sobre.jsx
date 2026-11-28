import { count } from '../../signals/counter'

export function Sobre() {
  return (
    <section class="flex flex-col items-center gap-6 text-center py-10">
      <div class="card bg-base-100 w-full max-w-md shadow">
        <div class="card-body items-center text-center">
          <h1 class="card-title text-3xl">Sobre</h1>
          <p>
            Página de exemplo. Use <code class="font-mono text-sm">src/pages</code>{' '}
            para novas rotas e registre-as em <code class="font-mono text-sm">App.jsx</code>.
          </p>
          <p class="text-sm text-base-content/60">
            Contador (signal): <span class="font-mono">{count}</span>
          </p>
        </div>
      </div>
    </section>
  )
}
