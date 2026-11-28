import { useRef } from 'preact/hooks'
import { count, countLabel, increment, reset } from '../../signals/counter'

export function Home() {
  const modalRef = useRef(null)

  return (
    <section class="flex flex-col items-center gap-6 text-center py-10">
      <h1 class="text-4xl font-bold">Preact Boilerplate</h1>
      <p class="text-base-content/70 max-w-lg">
        Starter leve com DaisyUI, Signals, router e client de API — sem o peso
        do React.
      </p>

      <div class="flex flex-wrap justify-center gap-2">
        <button type="button" class="btn btn-primary" onClick={increment}>
          {countLabel}
        </button>
        <button type="button" class="btn btn-outline" onClick={reset}>
          Reset
        </button>
        <button
          type="button"
          class="btn btn-ghost"
          onClick={() => modalRef.current?.showModal()}
        >
          Abrir modal
        </button>
      </div>

      <p class="text-sm text-base-content/50">
        Signal compartilhado: <span class="font-mono">{count}</span>
      </p>

      <dialog ref={modalRef} class="modal">
        <div class="modal-box text-left">
          <h3 class="text-lg font-bold">Pronto para começar</h3>
          <p class="py-4">
            Edite <code class="font-mono text-sm">src/pages</code>,{' '}
            <code class="font-mono text-sm">src/api</code> e{' '}
            <code class="font-mono text-sm">src/signals</code> conforme o
            projeto.
          </p>
          <div class="modal-action">
            <form method="dialog">
              <button type="submit" class="btn">
                Fechar
              </button>
            </form>
          </div>
        </div>
        <form method="dialog" class="modal-backdrop">
          <button type="submit">close</button>
        </form>
      </dialog>
    </section>
  )
}
