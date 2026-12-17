import { useSyncExternalStore } from 'react'

/**
 * Preferencia global del modelo de vehículo: '2d' (ilustración vectorial) o
 * '3d' (concepto isométrico). Se guarda en localStorage y se comparte entre
 * el selector de la cabecera y todos los componentes <Sweeper />.
 */
const STORAGE_KEY = 'velia-vehicle-variant'

function readInitial() {
  if (typeof window === 'undefined') return '2d'
  try {
    return window.localStorage.getItem(STORAGE_KEY) === '3d' ? '3d' : '2d'
  } catch {
    return '2d'
  }
}

let current = readInitial()
const listeners = new Set()

export function setVehicleModel(next) {
  const value = next === '3d' ? '3d' : '2d'
  if (value === current) return
  current = value
  try {
    window.localStorage.setItem(STORAGE_KEY, value)
  } catch {
    /* almacenamiento no disponible */
  }
  listeners.forEach((listener) => listener())
}

function subscribe(callback) {
  listeners.add(callback)
  return () => {
    listeners.delete(callback)
  }
}

function getSnapshot() {
  return current
}

export function useVehicleModel() {
  return useSyncExternalStore(subscribe, getSnapshot, () => '2d')
}
