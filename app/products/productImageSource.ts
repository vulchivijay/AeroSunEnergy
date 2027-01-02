const PRODUCT_IMAGE_VERSION = 'blueprint-20270102'

export function getProductImageSource(src: string): string {
  const separator = src.includes('?') ? '&' : '?'
  return `${src}${separator}v=${PRODUCT_IMAGE_VERSION}`
}
