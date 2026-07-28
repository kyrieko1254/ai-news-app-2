export default function DashboardLoading() {
  return (
    <div className="min-h-screen bg-zinc-50">
      <header className="bg-white border-b border-zinc-200">
        <div className="max-w-4xl mx-auto px-6 py-4 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h1 className="text-xl font-semibold text-zinc-900">AI 뉴스 수집기</h1>
          </div>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-6 py-8">
        {/* 뉴스 카드 스켈레톤 그리드 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {Array.from({ length: 6 }).map((_, i) => (
            <div
              key={i}
              className="bg-white rounded-xl border border-zinc-200 p-5 flex flex-col gap-3 animate-pulse"
            >
              {/* 카테고리 배지 + 날짜 자리 */}
              <div className="flex items-center justify-between">
                <div className="h-4 w-12 bg-zinc-100 rounded-full" />
                <div className="h-3 w-16 bg-zinc-100 rounded" />
              </div>

              {/* 제목 자리 */}
              <div className="h-5 w-4/5 bg-zinc-100 rounded" />

              {/* 요약 자리 */}
              <div className="flex flex-col gap-1.5">
                <div className="h-4 w-full bg-zinc-100 rounded" />
                <div className="h-4 w-3/4 bg-zinc-100 rounded" />
              </div>

              {/* 출처 + 액션 자리 */}
              <div className="flex items-center justify-between mt-auto pt-2 border-t border-zinc-100">
                <div className="h-3 w-16 bg-zinc-100 rounded" />
                <div className="h-3 w-10 bg-zinc-100 rounded" />
              </div>
            </div>
          ))}
        </div>
      </main>
    </div>
  )
}
