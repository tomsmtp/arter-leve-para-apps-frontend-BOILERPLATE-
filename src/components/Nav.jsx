import { Link } from 'preact-router/match'

export function Nav() {
  return (
    <div class="navbar bg-base-100 border-b border-base-300 px-4">
      <div class="flex-1">
        <Link href="/" class="text-xl font-semibold no-underline text-base-content">
          Boilerplate
        </Link>
      </div>
      <div class="flex-none">
        <ul class="menu menu-horizontal gap-1 px-0">
          <li>
            <Link activeClassName="menu-active" href="/">
              Home
            </Link>
          </li>
          <li>
            <Link activeClassName="menu-active" href="/sobre">
              Sobre
            </Link>
          </li>
        </ul>
      </div>
    </div>
  )
}
