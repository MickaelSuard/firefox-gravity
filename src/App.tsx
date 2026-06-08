import { useCallback, useEffect, useRef, useState } from 'react'
import type { CSSProperties, FormEvent } from 'react'
import * as Matter from 'matter-js'
import { Pencil, Search } from 'lucide-react'
import './App.css'

type Shortcut = {
  name: string
  detail: string
  icon: string
  variant: string
  accent: string
}

type Article = {
  title: string
  source: string
  image: string
  sponsored?: boolean
}

const shortcuts: Shortcut[] = [
  {
    name: 'Temu',
    detail: 'Sponsorisé',
    icon: 'TEMU',
    variant: 'temu',
    accent: '#ff7a1a',
  },
  {
    name: 'Hotels.com',
    detail: 'Sponsorisé',
    icon: 'H',
    variant: 'hotels',
    accent: '#f2382f',
  },
  {
    name: 'adidas',
    detail: 'Sponsorisé',
    icon: '///',
    variant: 'adidas',
    accent: '#0f1117',
  },
  {
    name: 'YouTube',
    detail: '',
    icon: '',
    variant: 'youtube',
    accent: '#ff0033',
  },
  {
    name: 'GitHub',
    detail: 'Repositories',
    icon: '</>',
    variant: 'github',
    accent: '#24292f',
  },
  {
    name: 'ChatGPT',
    detail: '',
    icon: 'AI',
    variant: 'chatgpt',
    accent: '#f6f7fb',
  },
  {
    name: 'Boîte de',
    detail: 'réception (...)',
    icon: 'M',
    variant: 'gmail',
    accent: '#f14d4d',
  },
  {
    name: 'Toutes les',
    detail: 'catégories ...',
    icon: 'T',
    variant: 'twitch',
    accent: '#8d58ff',
  },
]

const articles: Article[] = [
  {
    title:
      'Pourquoi il ne faut pas se baigner dans un lac de montagne même si on en a très envie',
    source: '20 Minutes',
    image:
      'https://images.unsplash.com/photo-1500534314209-a25ddb2bd429?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      'Patrick Bruel placé en garde à vue dans le cadre des plaintes pour violences sexuelles déposées contre lui',
    source: 'France Info',
    image:
      'https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?auto=format&fit=crop&w=720&q=80',
  },
  {
    title: 'Renforcez votre système de protection',
    source: 'Vérisure',
    image:
      'https://images.unsplash.com/photo-1558002038-1055907df827?auto=format&fit=crop&w=720&q=80',
    sponsored: true,
  },
  {
    title:
      'Les exercices simples à faire chaque jour pour activer et renforcer votre système lymphatique',
    source: 'GQ France',
    image:
      'https://images.unsplash.com/photo-1517836357463-d25dfeac3438?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      "Chaque Mardi et Vendredi, tentez de remporter minimum 17M avec EuroMillions",
    source: 'FDJ',
    image:
      'https://images.unsplash.com/photo-1567427017947-545c5f8d16ad?auto=format&fit=crop&w=720&q=80',
    sponsored: true,
  },
  {
    title:
      "À 7 ans, il signe pro sur Counter-Strike et se fait bannir pour 6 ans",
    source: 'Numerama',
    image:
      'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      'Jardinage : le secret des pros pour faire exploser votre récolte de poivrons et piments',
    source: 'Positivr',
    image:
      'https://images.unsplash.com/photo-1524593166156-312f362cada0?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      'Mort de Bernadette Chirac : le jour où la Première dame quittait l’Élysée avec nostalgie',
    source: 'France Info',
    image:
      'https://images.unsplash.com/photo-1529107386315-e1a2ed48a620?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      '3% de votre investissement reversés en part de SCPI, dans la limite de 10 000€',
    source: "CORUM L'Épargne",
    image:
      'https://images.unsplash.com/photo-1554224155-6726b3ff858f?auto=format&fit=crop&w=720&q=80',
    sponsored: true,
  },
  {
    title:
      "Pourquoi un agent de l'ONF a été mis en examen dans l'enquête sur le mégafeu des Corbières",
    source: 'Le Nouvel Obs',
    image:
      'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      "La Coupe du monde de foot, apogée d'une bromance très décriée entre Trump et Infantino",
    source: 'Le HuffPost',
    image:
      'https://images.unsplash.com/photo-1518604666860-9ed391f76460?auto=format&fit=crop&w=720&q=80',
  },
  {
    title:
      'La maison connectée gagne du terrain dans les foyers français',
    source: 'Ouest-France',
    image:
      'https://images.unsplash.com/photo-1556912173-3bb406ef7e77?auto=format&fit=crop&w=720&q=80',
  },
]

function App() {
  const [gravityStarted, setGravityStarted] = useState(false)
  const [gravityActive, setGravityActive] = useState(false)
  const gravityItemsRef = useRef<Set<HTMLElement>>(new Set())

  const grabGravityItem = useCallback((node: HTMLElement | null) => {
    if (node) {
      gravityItemsRef.current.add(node)
    }
  }, [])

  const startGravity = useCallback(() => {
    setGravityStarted(true)
  }, [])

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    if (!gravityStarted) {
      startGravity()
    }
  }

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      '(prefers-reduced-motion: reduce)',
    ).matches
    const elements = Array.from(gravityItemsRef.current).filter((element) => {
      const rect = element.getBoundingClientRect()
      return rect.width > 0 && rect.height > 0
    })
    const previousStyles = new Map<HTMLElement, string | null>()
    let engine: Matter.Engine | null = null
    let runner: Matter.Runner | null = null
    let mouse: Matter.Mouse | null = null
    let removeHoldListeners: (() => void) | null = null
    let animationFrame = 0

    setGravityActive(false)

    if (!gravityStarted || prefersReducedMotion || elements.length === 0) {
      return undefined
    }

    const startTimer = window.setTimeout(() => {
      const snapshots = elements.map((element) => ({
        element,
        rect: element.getBoundingClientRect(),
      }))

      engine = Matter.Engine.create({
        gravity: {
          x: 0,
          y: 1,
          scale: 0.001,
        },
      })

      engine.positionIterations = 8
      engine.velocityIterations = 6

      const width = window.innerWidth
      const height = window.innerHeight
      const worldCategory = 0x0001
      const objectCategory = 0x0002

      const bodies = snapshots.map(({ element, rect }, index) => {
        previousStyles.set(element, element.getAttribute('style'))

        element.classList.add('gravity-object')
        element.style.position = 'fixed'
        element.style.left = `${rect.left}px`
        element.style.top = `${rect.top}px`
        element.style.width = `${rect.width}px`
        element.style.height = `${rect.height}px`
        element.style.margin = '0'
        element.style.zIndex = `${40 + index}`
        element.style.transformOrigin = 'center center'
        element.style.willChange = 'transform'

        const body = Matter.Bodies.rectangle(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          rect.width,
          rect.height,
          {
            restitution: 0.08,
            friction: 1,
            frictionAir: 0.038,
            frictionStatic: 0.8,
            density: 0.0018,
            chamfer: { radius: Math.min(12, rect.height / 5, rect.width / 5) },
            collisionFilter: {
              category: objectCategory,
              mask: objectCategory | worldCategory,
            },
          },
        )

        const direction = index % 2 === 0 ? 1 : -1
        const articleTilt = 0.08 + (index % 4) * 0.025
        const smallTilt = 0.025 + (index % 3) * 0.012
        const initialAngle = direction * (
          element.classList.contains('article-card') ? articleTilt : smallTilt
        )

        Matter.Body.rotate(body, initialAngle)
        Matter.Body.setAngularVelocity(body, direction * 0.014)

        return body
      })

      const floor = Matter.Bodies.rectangle(width / 2, height + 48, width * 3, 96, {
        isStatic: true,
        collisionFilter: { category: worldCategory, mask: objectCategory },
      })
      const ceiling = Matter.Bodies.rectangle(width / 2, -60, width * 3, 120, {
        isStatic: true,
        collisionFilter: { category: worldCategory, mask: objectCategory },
      })
      const leftWall = Matter.Bodies.rectangle(-60, height / 2, 120, height * 3, {
        isStatic: true,
        collisionFilter: { category: worldCategory, mask: objectCategory },
      })
      const rightWall = Matter.Bodies.rectangle(width + 60, height / 2, 120, height * 3, {
        isStatic: true,
        collisionFilter: { category: worldCategory, mask: objectCategory },
      })

      mouse = Matter.Mouse.create(document.body)
      const mouseConstraint = Matter.MouseConstraint.create(engine, {
        mouse,
        collisionFilter: { mask: objectCategory },
        constraint: {
          stiffness: 0.075,
          damping: 0.36,
          render: { visible: false },
        },
      })

      let isMouseDown = false
      const releaseHeldBody = () => {
        const releasedBody = mouseConstraint.body

        if (releasedBody) {
          Matter.Body.setVelocity(releasedBody, {
            x: releasedBody.velocity.x * 0.28,
            y: releasedBody.velocity.y * 0.28,
          })
          Matter.Body.setAngularVelocity(
            releasedBody,
            releasedBody.angularVelocity * 0.18,
          )
        }

        ; (mouseConstraint as unknown as { body: Matter.Body | null }).body = null
        mouseConstraint.constraint.bodyB = null
        mouseConstraint.mouse.button = -1
      }
      const holdStarted = () => {
        isMouseDown = true
      }
      const holdStopped = () => {
        isMouseDown = false
        releaseHeldBody()
      }

      Matter.Events.on(mouseConstraint, 'mousedown', holdStarted)
      Matter.Events.on(mouseConstraint, 'mouseup', holdStopped)
      window.addEventListener('mouseup', holdStopped)
      window.addEventListener('pointerup', holdStopped)
      window.addEventListener('blur', holdStopped)
      removeHoldListeners = () => {
        window.removeEventListener('mouseup', holdStopped)
        window.removeEventListener('pointerup', holdStopped)
        window.removeEventListener('blur', holdStopped)
      }

      Matter.Events.on(engine, 'beforeUpdate', () => {
        if (!isMouseDown && mouseConstraint.body) {
          releaseHeldBody()
        }

        bodies.forEach((body) => {
          const maxSpeed = mouseConstraint.body === body ? 14 : 19
          const speed = Math.hypot(body.velocity.x, body.velocity.y)

          if (speed > maxSpeed) {
            const ratio = maxSpeed / speed
            Matter.Body.setVelocity(body, {
              x: body.velocity.x * ratio,
              y: body.velocity.y * ratio,
            })
          }

          if (Math.abs(body.angularVelocity) > 0.18) {
            Matter.Body.setAngularVelocity(
              body,
              Math.sign(body.angularVelocity) * 0.18,
            )
          }
        })
      })

      Matter.Composite.add(engine.world, [
        ...bodies,
        floor,
        ceiling,
        leftWall,
        rightWall,
        mouseConstraint,
      ])

      runner = Matter.Runner.create()
      Matter.Runner.run(runner, engine)
      document.body.classList.add('gravity-running')
      setGravityActive(true)

      const paint = () => {
        bodies.forEach((body, index) => {
          const { element, rect } = snapshots[index]
          const x = body.position.x - rect.left - rect.width / 2
          const y = body.position.y - rect.top - rect.height / 2
          element.style.transform = `translate3d(${x}px, ${y}px, 0) rotate(${body.angle}rad)`
        })

        animationFrame = window.requestAnimationFrame(paint)
      }

      paint()
    }, 90)

    return () => {
      window.clearTimeout(startTimer)
      window.cancelAnimationFrame(animationFrame)
      document.body.classList.remove('gravity-running')

      if (runner) {
        Matter.Runner.stop(runner)
      }

      if (engine) {
        Matter.Composite.clear(engine.world, false)
        Matter.Engine.clear(engine)
      }

      if (mouse) {
        Matter.Mouse.clearSourceEvents(mouse)
      }

      removeHoldListeners?.()

      elements.forEach((element) => {
        element.classList.remove('gravity-object')
        const previousStyle = previousStyles.get(element)

        if (previousStyle) {
          element.setAttribute('style', previousStyle)
        } else {
          element.removeAttribute('style')
        }
      })
    }
  }, [gravityStarted])

  return (
    <>
      <div
        className={`start-page ${gravityActive ? 'is-gravity-active' : ''}`}
      >
        <header className="masthead" ref={grabGravityItem}>
          <img src='firefox.png' alt="Firefox" className="firefox-mark" />
          <span>Firefox</span>
        </header>

        <main className="home">
          <form className="search-shell" ref={grabGravityItem} onSubmit={handleSearch}>
            <Search aria-hidden="true" size={24} strokeWidth={2.5} />
            <input
              aria-label="Recherche"
              defaultValue=""
              placeholder="Rechercher avec Google ou saisir une adresse"
            />
          </form>

          <section className="shortcuts" aria-label="Raccourcis">
            {shortcuts.map((shortcut) => (
              <button
                className="shortcut-card"
                key={shortcut.name}
                ref={grabGravityItem}
                style={{ '--tile-accent': shortcut.accent } as CSSProperties}
                type="button"
              >
                <span className={`shortcut-icon shortcut-icon--${shortcut.variant}`}>
                  {shortcut.icon}
                </span>
                <strong>{shortcut.name}</strong>
                {shortcut.detail ? <small>{shortcut.detail}</small> : <small>&nbsp;</small>}
              </button>
            ))}
          </section>

          <section className="recommendations">
            <h1 ref={grabGravityItem}>Des articles qui font réfléchir</h1>
            <div className="article-grid">
              {articles.map((article) => (
                <article className="article-card" key={article.title} ref={grabGravityItem}>
                  <img src={article.image} alt="" draggable={false} />
                  <div className="article-content">
                    <h2>{article.title}</h2>
                    <p>
                      <span className="source-badge" aria-hidden="true">
                        {article.source.slice(0, 1)}
                      </span>
                      <span>{article.source}</span>
                      {article.sponsored ? <span className="sponsored">Sponsorisé</span> : null}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </section>
        </main>
      </div>

      <button
        className="corner-tool"
        type="button"
        aria-label="Personnaliser"
      >
        <Pencil aria-hidden="true" size={20} />
      </button>

    </>
  )
}

export default App
