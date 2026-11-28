import { signal, computed } from '@preact/signals'

export const count = signal(0)

export const countLabel = computed(() => `Count is ${count.value}`)

export function increment() {
  count.value++
}

export function reset() {
  count.value = 0
}
