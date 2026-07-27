"use client"

import { useState } from "react"
import SaveButton from "./SaveButton"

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
    if (!confirm("이 뉴스를 삭제하시겠습니까?")) return

    setDeleting(true)
    try {
      const res = await fetch(`/api/news/${article.id}`, { method: "DELETE" })
      if (res.ok) {
        setDeleted(true)
      }
    } finally {
      setDeleting(false)
    }
  }

  if (deleted) return null

  return (
    <article className="relative bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-3 hover:shadow-sm transition-shadow">
      {/* 삭제 버튼 */}
      <button
        onClick={handleDelete}
        disabled={deleting}
        aria-label="뉴스 삭제"
        className="absolute top-3 right-3 w-6 h-6 flex items-center justify-center rounded-full text-zinc-400 hover:text-zinc-700 hover:bg-zinc-100 transition-colors disabled:opacity-50"
      >
        ✕
      </button>

      {/* 카테고리 배지 + 날짜 */}
      <div className="flex items-center justify-between pr-6">
        {article.categoryName ? (
          <span className="text-xs font-medium px-2 py-0.5 rounded-full bg-zinc-100 text-zinc-600">
            {article.categoryName}
          </span>
        ) : (
          <span />
        )}
        <time className="text-xs text-zinc-400">{dateStr}</time>
      </div>

      {/* 제목 */}
      <h2 className="text-base font-semibold text-zinc-900 leading-snug line-clamp-2">
        {article.translatedTitle ?? article.originalTitle}
      </h2>

      {/* 요약 */}
      {article.summary && (
        <p className="text-sm text-zinc-500 leading-relaxed line-clamp-3">
          {article.summary}
        </p>
      )}

      {/* 출처 + 원문 링크 */}
      <div className="flex items-center justify-between mt-auto pt-2 border-t border-zinc-100">
        <span className="text-xs text-zinc-400 truncate max-w-[40%]">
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
          <SaveButton
            articleId={article.id}
            initiallySaved={!!article.notionPageId}
          />
        </div>
      </div>
    </article>
  )
}
