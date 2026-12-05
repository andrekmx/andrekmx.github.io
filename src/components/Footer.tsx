import { profile } from '../data/profile.ts'

export function Footer() {
  return (
    <footer className="footer container mono">
      <span>
        © {new Date().getFullYear()} {profile.name}
      </span>
      <a href="#topo">voltar ao topo ↑</a>
    </footer>
  )
}
