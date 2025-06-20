"use client"

import React from "react"

/**
 * Utilidad mejorada para optimización de imágenes
 * Maneja CORS y errores de manera más robusta
 */

interface ImageOptimizationOptions {
  quality?: number
  width?: number
  height?: number
  format?: "webp" | "jpeg" | "png"
}

interface OptimizedImageResult {
  url: string
  isOptimized: boolean
  originalUrl: string
}

class ImageOptimizer {
  private canvas: HTMLCanvasElement
  private ctx: CanvasRenderingContext2D
  private cache: Map<string, OptimizedImageResult> = new Map()

  constructor() {
    this.canvas = document.createElement("canvas")
    this.ctx = this.canvas.getContext("2d")!
  }

  /**
   * Convierte una imagen a WebP con manejo robusto de errores
   */
  async convertToWebP(imageUrl: string, options: ImageOptimizationOptions = {}): Promise<OptimizedImageResult> {
    const { quality = 0.8, width, height, format = "webp" } = options

    // Verificar cache primero
    const cacheKey = `${imageUrl}_${width}_${height}_${quality}_${format}`
    if (this.cache.has(cacheKey)) {
      return this.cache.get(cacheKey)!
    }

    // Resultado por defecto (imagen original)
    const defaultResult: OptimizedImageResult = {
      url: imageUrl,
      isOptimized: false,
      originalUrl: imageUrl,
    }

    try {
      // Verificar si el navegador soporta WebP
      if (!this.supportsWebP() && format === "webp") {
        this.cache.set(cacheKey, defaultResult)
        return defaultResult
      }

      // Verificar si es una URL válida
      if (!this.isValidImageUrl(imageUrl)) {
        this.cache.set(cacheKey, defaultResult)
        return defaultResult
      }

      const img = await this.loadImageSafely(imageUrl)

      if (!img) {
        this.cache.set(cacheKey, defaultResult)
        return defaultResult
      }

      // Configurar dimensiones del canvas
      const targetWidth = width || img.naturalWidth
      const targetHeight = height || img.naturalHeight

      this.canvas.width = targetWidth
      this.canvas.height = targetHeight

      // Limpiar canvas
      this.ctx.clearRect(0, 0, targetWidth, targetHeight)

      // Dibujar imagen redimensionada
      this.ctx.drawImage(img, 0, 0, targetWidth, targetHeight)

      // Convertir a formato especificado
      const optimizedDataUrl = this.canvas.toDataURL(`image/${format}`, quality)

      const result: OptimizedImageResult = {
        url: optimizedDataUrl,
        isOptimized: true,
        originalUrl: imageUrl,
      }

      // Guardar en cache
      this.cache.set(cacheKey, result)
      return result
    } catch (error) {
      console.warn(`No se pudo optimizar la imagen ${imageUrl}:`, error)
      this.cache.set(cacheKey, defaultResult)
      return defaultResult
    }
  }

  /**
   * Carga una imagen de forma segura con múltiples estrategias
   */
  private loadImageSafely(url: string): Promise<HTMLImageElement | null> {
    return new Promise((resolve) => {
      const img = new Image()

      // Timeout para evitar cuelgues
      const timeout = setTimeout(() => {
        resolve(null)
      }, 5000)

      img.onload = () => {
        clearTimeout(timeout)
        resolve(img)
      }

      img.onerror = () => {
        clearTimeout(timeout)
        // Intentar sin crossOrigin si falla
        if (img.crossOrigin) {
          const img2 = new Image()
          img2.onload = () => resolve(img2)
          img2.onerror = () => resolve(null)
          img2.src = url
        } else {
          resolve(null)
        }
      }

      // Intentar primero con crossOrigin
      if (this.isCrossOrigin(url)) {
        img.crossOrigin = "anonymous"
      }

      img.src = url
    })
  }

  /**
   * Verifica si una URL es cross-origin
   */
  private isCrossOrigin(url: string): boolean {
    try {
      const urlObj = new URL(url, window.location.href)
      return urlObj.origin !== window.location.origin
    } catch {
      return false
    }
  }

  /**
   * Verifica si es una URL de imagen válida
   */
  private isValidImageUrl(url: string): boolean {
    if (!url || typeof url !== "string") return false

    // Verificar si es una URL válida
    try {
      new URL(url, window.location.href)
    } catch {
      return false
    }

    // Verificar extensiones de imagen comunes
    const imageExtensions = /\.(jpg|jpeg|png|gif|webp|svg|bmp)(\?.*)?$/i
    const isImageExtension = imageExtensions.test(url)

    // También permitir placeholder.svg y data URLs
    const isPlaceholder = url.includes("placeholder.svg")
    const isDataUrl = url.startsWith("data:image/")

    return isImageExtension || isPlaceholder || isDataUrl
  }

  /**
   * Verifica si el navegador soporta WebP
   */
  private supportsWebP(): boolean {
    try {
      const canvas = document.createElement("canvas")
      canvas.width = 1
      canvas.height = 1
      return canvas.toDataURL("image/webp").indexOf("data:image/webp") === 0
    } catch {
      return false
    }
  }

  /**
   * Optimiza múltiples imágenes
   */
  async optimizeMultiple(imageUrls: string[], options: ImageOptimizationOptions = {}): Promise<OptimizedImageResult[]> {
    const promises = imageUrls.map((url) => this.convertToWebP(url, options))
    return Promise.all(promises)
  }

  /**
   * Limpia el cache
   */
  clearCache(): void {
    this.cache.clear()
  }

  /**
   * Obtiene estadísticas del cache
   */
  getCacheStats(): { size: number; optimized: number; failed: number } {
    const entries = Array.from(this.cache.values())
    return {
      size: entries.length,
      optimized: entries.filter((e) => e.isOptimized).length,
      failed: entries.filter((e) => !e.isOptimized).length,
    }
  }
}

// Instancia singleton
export const imageOptimizer = new ImageOptimizer()

// Hook personalizado para React
export const useImageOptimizer = () => {
  const [isOptimizing, setIsOptimizing] = React.useState(false)

  const optimizeImage = React.useCallback(async (url: string, options?: ImageOptimizationOptions) => {
    setIsOptimizing(true)
    try {
      const result = await imageOptimizer.convertToWebP(url, options)
      return result
    } finally {
      setIsOptimizing(false)
    }
  }, [])

  const optimizeMultiple = React.useCallback(async (urls: string[], options?: ImageOptimizationOptions) => {
    setIsOptimizing(true)
    try {
      const results = await imageOptimizer.optimizeMultiple(urls, options)
      return results
    } finally {
      setIsOptimizing(false)
    }
  }, [])

  const clearCache = React.useCallback(() => {
    imageOptimizer.clearCache()
  }, [])

  const getCacheStats = React.useCallback(() => {
    return imageOptimizer.getCacheStats()
  }, [])

  return {
    optimizeImage,
    optimizeMultiple,
    isOptimizing,
    clearCache,
    getCacheStats,
  }
}

// Función utilitaria simple
export const optimizeImageUrl = async (url: string, options?: ImageOptimizationOptions): Promise<string> => {
  const result = await imageOptimizer.convertToWebP(url, options)
  return result.url
}

export default imageOptimizer



