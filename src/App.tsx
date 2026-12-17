import { lazy, Suspense } from "react"
import { useRouter } from "@/application/hooks/useRouter"
import { useTheme } from "@/application/hooks/useTheme"
import { LandingPage } from "@/presentation/pages/LandingPage"

const ArticlesDirectoryPage = lazy(() =>
  import("@/presentation/pages/ArticlesDirectoryPage").then((m) => ({ default: m.ArticlesDirectoryPage })),
)
const ArticleReaderPage = lazy(() =>
  import("@/presentation/pages/ArticleReaderPage").then((m) => ({ default: m.ArticleReaderPage })),
)
const ClaimVoucherPage = lazy(() =>
  import("@/presentation/pages/ClaimVoucherPage").then((m) => ({ default: m.ClaimVoucherPage })),
)
const ClaimVoucherPremiumPage = lazy(() =>
  import("@/presentation/pages/ClaimVoucherPremiumPage").then((m) => ({ default: m.ClaimVoucherPremiumPage })),
)

export default function App() {
  const { route, navigate } = useRouter()
  const { dark, setDark, toggleDark } = useTheme()

  if (route.kind === "articles-list") {
    return (
      <Suspense fallback={null}>
        <ArticlesDirectoryPage
          dark={dark}
          onToggleDark={toggleDark}
          initialCategory={route.category}
          onNavigate={navigate}
        />
      </Suspense>
    )
  }

  if (route.kind === "article-detail") {
    return (
      <Suspense fallback={null}>
        <ArticleReaderPage
          uuid={route.uuid}
          dark={dark}
          onToggleDark={toggleDark}
          onNavigate={navigate}
        />
      </Suspense>
    )
  }

  if (route.kind === "claim-voucher" || route.kind === "claim-voucher-vr") {
    return (
      <Suspense fallback={null}>
        <ClaimVoucherPage
          mode={route.kind === "claim-voucher-vr" ? "vr" : "standard"}
          dark={dark}
          onToggleDark={toggleDark}
          onNavigate={navigate}
        />
      </Suspense>
    )
  }

  if (route.kind === "claim-voucher-premium") {
    return (
      <Suspense fallback={null}>
        <ClaimVoucherPremiumPage dark={dark} onToggleDark={toggleDark} onNavigate={navigate} />
      </Suspense>
    )
  }

  return <LandingPage dark={dark} onDarkChange={setDark} onNavigate={navigate} />
}
