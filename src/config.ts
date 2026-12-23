const env = import.meta.env
const clean = (v?: string) => v?.trim() ?? ''
const https = (v?: string) => (/^https:\/\/\S+$/i.test(clean(v)) ? clean(v) : '')
const apk = https(env.VITE_APK_DOWNLOAD_URL)

export const config = {
  version: 'v1.1.0',
  apkUrl: /\.apk(\?.*)?$/i.test(apk) ? apk : '',
  apkSize: clean(env.VITE_APK_SIZE),
  github: https(env.VITE_GITHUB_URL),
  email: clean(env.VITE_CONTACT_EMAIL),
  privacy: https(env.VITE_PRIVACY_URL),
  /** File in public/, e.g. 'logo.png'. Empty uses the placeholder mark. */
  logo: 'logo.png',
  /** Real app screenshots in public/screenshots/, in display order. */
  screenshots: [
    { file: '1.webp', label: 'Home', alt: 'Home screen with Play, Settings and What’s New' },
    { file: '2.webp', label: 'Add players', alt: 'New game screen with player count and names' },
    { file: '3.webp', label: 'Pick a category', alt: 'Category list: songs and artists, worldwide, Balkan and Latino' },
    { file: '4.webp', label: 'Pass the phone', alt: 'Card asking John Doe to tap to reveal his role' },
    { file: '5.webp', label: 'Impostor card', alt: 'Red Impostor card showing the hint Thunder' },
    { file: '6.webp', label: 'Player card', alt: 'Card showing the artist Imagine Dragons' },
    { file: '7.webp', label: 'Everyone’s ready', alt: 'Game Finished screen after everyone has seen their role' },
  ],
}
export const asset = (path: string) => env.BASE_URL + path
