/**
 * Detects the user's operating system from the browser's userAgent string.
 * Returns 'ios', 'android', or 'desktop'.
 */
export function getDevicePlatform(): 'ios' | 'android' | 'desktop' {
  const ua = navigator.userAgent || navigator.vendor || ''

  // iOS detection: iPhone, iPad, iPod, or Mac with touch (iPad on iOS 13+)
  if (/iPad|iPhone|iPod/.test(ua) && !(window as unknown as Record<string, unknown>).MSStream) {
    return 'ios'
  }
  // iPad on iOS 13+ reports as Mac but has touch
  if (/Macintosh/.test(ua) && navigator.maxTouchPoints > 1) {
    return 'ios'
  }

  // Android detection
  if (/android/i.test(ua)) {
    return 'android'
  }

  return 'desktop'
}

/**
 * Returns the appropriate download route based on the detected device platform.
 */
export function getDownloadRoute(): string {
  const platform = getDevicePlatform()
  if (platform === 'ios') return '/download/ios'
  if (platform === 'android') return '/download/android'
  // Desktop defaults to Android (Google Play) as the primary store
  return '/download/android'
}
