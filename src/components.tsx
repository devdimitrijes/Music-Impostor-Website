import { asset, config } from './config'

export function Brand() {
  return (
    <a className="brand" href="#top">
      <img src={asset(config.logo || 'favicon.svg')} alt="" width="24" height="36" />
      Music Impostor
    </a>
  )
}

export function Download() {
  if (config.apkUrl)
    return <a className="button" href={config.apkUrl} download>Download now</a>
  return (
    <div>
      <button className="button" disabled>Download coming soon</button>
      {import.meta.env.DEV && <p className="small">Set VITE_APK_DOWNLOAD_URL in .env.local</p>}
    </div>
  )
}

export function Phone({ file, alt, eager }: { file: string; alt: string; eager?: boolean }) {
  return (
    <figure className="phone">
      <img width="540" height="1080" src={asset('screenshots/' + file)} alt={alt} loading={eager ? 'eager' : 'lazy'} />
    </figure>
  )
}

/* Players as equalizer bars, one out of time. */
export function Players() {
  return (
    <div className="players" role="img" aria-label="Sound bars moving together, with one out of time: the Impostor">
      {Array.from({ length: 9 }, (_, i) => (
        <i key={i} className={i === 6 ? 'odd' : ''} style={{ animationDelay: `${i === 6 ? -0.9 : i * -0.12}s` }} />
      ))}
    </div>
  )
}
