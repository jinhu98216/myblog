import { useState, useEffect } from 'react'
import { Outlet } from 'react-router-dom'
import Header from './Header'
import Footer from './Footer'
import SearchDialog from '@/components/blog/SearchDialog'
import BackToTop from '@/components/ui/BackToTop'
import { fetchJSON } from '@/lib/fetch'
import { getIndexUrl } from '@/lib/paths'
import type { PostSummary, HomeIndex } from '@/types/post'

export default function Layout({ children }: { children?: React.ReactNode }) {
  const [searchOpen, setSearchOpen] = useState(false)
  const [posts, setPosts] = useState<PostSummary[]>([])

  useEffect(() => {
    fetchJSON<HomeIndex>(getIndexUrl()).then(data => {
      setPosts(data.posts)
    })
  }, [])

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <Header onSearchOpen={() => setSearchOpen(true)} />
      <main className="flex-1">
        {children || <Outlet />}
      </main>
      <Footer />
      <BackToTop />
      <SearchDialog posts={posts} open={searchOpen} onClose={() => setSearchOpen(false)} />
    </div>
  )
}
