'use client'

import { useState } from 'react'
import SaveButton from './SaveButton'

interface Props {
  article: {
    id: string
    translatedTitle: string | null
    originalTitle: string
    summary: string | null
    source: string
    originalUrl: string
    categoryName: string | null
    notionPageId: string | null
  }
  dateStr: string
}

export default function NewsCard({ article, dateStr }: Props) {
  const [deleted, setDeleted] = useState(false)
  const [deleting, setDeleting] = useState(false)

  async function handleDelete() {
    if (deleting) return
    if (!confirm('이 뉴스를 삭제하시겠습니까?')) return

    setDeleting(true)
    try {
      const res = await fetch(`/api/news/${article.id}`, { method: 'DELETE' })
      if (res.ok) {
        setDeleted(true)
      }
    } finally {
      setDeleting(false)
    }
  }

  if (deleted) return null

  return (
    <article className="group relative bg-white rounded-xl border border-zinc-200 p-6 flex flex-col gap-4 transition-all duration-200 hover:border-zinc-300 hover:shadow-md hover:-translate-y-0.5">
      {/* 삭제 버튼: 평소엔 숨기고 카드 hover 시에만 노출 */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        aria-label="뉴스 삭제"
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full text-zinc-400 opacity-0 group-hover:opacity-100 hover:text-zinc-700 hover:bg-zinc-100 transition-all disabled:opacity-50"
      >
        ✕
      </button>

      {/* 카테고리 배지 + 날짜 */}
      <div className="flex items-center justify-between pr-6">
        {article.categoryName ? (
          <span className="text-xs font-semibold px-2.5 py-1 rounded-full bg-indigo-50 text-indigo-600">
            {article.categoryName}
          </span>
        ) : (
          <span />
        )}
        <time className="text-xs text-zinc-400 tabular-nums">{dateStr}</time>
      </div>

      {/* 제목 */}
      <h2 className="text-lg font-semibold text-zinc-900 leading-snug tracking-tight line-clamp-2 transition-colors group-hover:text-indigo-600">
        {article.translatedTitle ?? article.originalTitle}
      </h2>

      {/* 요약 */}
      {article.summary && (
        <p className="text-sm text-zinc-600 leading-relaxed line-clamp-3">{article.summary}</p>
      )}

      {/* 출처 + 원문 링크 */}
      <div className="flex items-center justify-between mt-auto pt-3 border-t border-zinc-100">
        <span className="text-xs font-medium text-zinc-400 truncate max-w-[40%]">
          {article.source}
        </span>
        <div className="flex items-center gap-3">
          <a
            href={article.originalUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs text-zinc-500 hover:text-zinc-900 transition-colors"
          >
            원문
          </a>
          <SaveButton articleId={article.id} initiallySaved={!!article.notionPageId} />
        </div>
      </div>
    </article>
  )
}
