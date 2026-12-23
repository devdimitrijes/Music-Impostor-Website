import { Brand, Download, Phone, Players } from './components'
import { config } from './config'

const steps = [
  ['Get your secret word', 'Everyone gets the same song or artist. The Impostor gets only a hint.', ['Secret word', 'Secret word', 'Hint']],
  ['Give your clue', 'Go around the group, each saying one word linked to the secret.', ['One word', 'One word', 'One word']],
  ['Find the Impostor', 'The Impostor listens, bluffs and tries to work out the answer.', ['🎧', '🎧', '❓']],
  ['Vote!', 'After several rounds, everyone votes for who they think is faking.', ['👉', '👉', '🕵️']],
] as const

const features = [
  ['Music is the secret', 'Every word is a song or an artist, so your music knowledge is in play.'],
  ['Hidden roles', 'Regular players know the word. The Impostor is only pretending to.'],
  ['A hint for the Impostor', 'Something to bluff with, if you listen closely.'],
  ['Pass one phone around', 'Each player taps to reveal their role, then hands it on.'],
  ['Six categories', 'Songs or artists: known worldwide, mixed Balkan or Latino.'],
  ['Set up your group', 'Choose the number of players, add their names and pick how many Impostors.'],
]

export default function App() {
  const impostor = config.screenshots[4]
  const artist = config.screenshots[5]
  return (
    <>
      <a className="skip" href="#main">Skip to content</a>
      <header id="top">
        <nav className="wrap" aria-label="Main">
          <Brand />
          <ul>
            <li><a href="#how">How to Play</a></li>
            <li><a href="#features">Features</a></li>
            <li><a href="#download">Download</a></li>
          </ul>
        </nav>
      </header>
      <main id="main">
        <section className="hero wrap">
          <div>
            <h1>One word. One Impostor. Can you spot them?</h1>
            <p className="tagline">Pass the device. Know the song. Find the impostor.</p>
            <p className="lead">A music guessing party game where your friends know the song, but someone is just pretending.</p>
            <Download />
            <p className="small">For Android. Version {config.version}. 3 or more players, one phone.</p>
          </div>
          <div className="duo">
            <Phone {...artist} eager />
            <Phone {...impostor} eager />
          </div>
        </section>

        <section id="how" className="wrap">
          <h2>How to play</h2>
          <ol className="steps">
            {steps.map(([title, text, art], n) => (
              <li key={title} className="reveal">
                <div className="art" aria-hidden="true">
                  {art.map((label, i) => <b key={i} className={i === 2 && n !== 1 ? 'hot' : ''}>{label}</b>)}
                </div>
                <h3>{title}</h3>
                <p>{text}</p>
              </li>
            ))}
          </ol>
          <div className="win reveal">
            <p><strong>The Impostor wins</strong> by figuring out the secret word, or by not being identified.</p>
            <p><strong>Everyone else wins</strong> if the Impostor doesn’t figure out the word and gets voted out.</p>
          </div>
        </section>

        <section id="features" className="wrap split">
          <h2>Can your friends tell you’re bluffing?</h2>
          <dl>
            {features.map(([t, d]) => (
              <div key={t} className="reveal"><dt>{t}</dt><dd>{d}</dd></div>
            ))}
          </dl>
        </section>

        {(
          <section className="wrap">
            <h2>Inside the app</h2>
            <ol className="shots">
              {config.screenshots.map((s) => (
                <li key={s.file}><Phone {...s} /><p>{s.label}</p></li>
              ))}
            </ol>
          </section>
        )}

        <section id="download" className="wrap">
          <div className="cta">
            <Players />
            <h2>Ready to find the Impostor?</h2>
            <p>Gather your friends, download Music Impostor and let the guessing begin.</p>
            <Download />
            <p className="small">Android APK, version {config.version}{config.apkSize && `, ${config.apkSize}`}. Android may ask you to allow installs from your browser.</p>
          </div>
        </section>
      </main>
      <footer className="wrap">
        <Brand />
        <span>{config.version}</span>
        {config.github && <a href={config.github}>GitHub</a>}
        {config.email && <a href={`mailto:${config.email}`}>Contact</a>}
        {config.privacy && <a href={config.privacy}>Privacy Policy</a>}
      </footer>
    </>
  )
}
