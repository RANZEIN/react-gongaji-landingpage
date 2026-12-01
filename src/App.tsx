import { useRouter } from "@/application/hooks/useRouter"
import { useTheme } from "@/application/hooks/useTheme"
import { ArticleReaderPage } from "@/presentation/pages/ArticleReaderPage"
import { ArticlesDirectoryPage } from "@/presentation/pages/ArticlesDirectoryPage"
import { LandingPage } from "@/presentation/pages/LandingPage"

export default function App() {
  const { route, navigate } = useRouter()
  const { dark, setDark, toggleDark } = useTheme()

  if (route.kind === "articles-list") {
    return (
      <ArticlesDirectoryPage
        dark={dark}
        onToggleDark={toggleDark}
        initialCategory={route.category}
        onNavigate={navigate}
      />
    )
  }

  if (route.kind === "article-detail") {
    return (
      <ArticleReaderPage
        uuid={route.uuid}
        dark={dark}
        onToggleDark={toggleDark}
        onNavigate={navigate}
      />
    )
  }

  return <LandingPage dark={dark} onDarkChange={setDark} onNavigate={navigate} />
}
