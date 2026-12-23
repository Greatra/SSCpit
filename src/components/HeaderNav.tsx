import React from 'react'
import { motion } from 'motion/react'
import { Search, Bookmark, ArrowLeft, BookOpen, FileText } from 'lucide-react'
import { useStudyStore } from '../stores/useStudyStore'
import { ShivmudraEmblem } from './brand/ShivmudraEmblem'

export const HeaderNav: React.FC = () => {
  const {
    activeViewTab,
    setActiveViewTab,
    activeSubject,
    setActiveSubject,
    selectedChapterId,
    setSelectedChapterId,
    setIsSearchOpen,
    bookmarks,
    activeSubjectFilter,
  } = useStudyStore()
  const currentSubject = activeSubjectFilter || activeSubject

  return (
    <header className="sticky top-0 z-50 w-full bg-[#070709]/95 backdrop-blur-md">
      {/* Archival Double Hairline Rule (Royal Gold & Saffron) */}
      <div className="archival-double-rule" />

      <nav className="border-b border-[rgba(255,255,255,0.08)] text-[#FDFCFB] px-3 sm:px-6 lg:px-12 md:h-16 flex flex-wrap md:flex-nowrap items-center justify-between gap-x-2 sm:gap-x-3 min-w-0">
        {/* Left Brand Identity */}
        <div className="order-1 h-14 md:h-auto flex items-center gap-2 sm:gap-4 min-w-0 shrink-0">
          {selectedChapterId && (
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              transition={{ type: 'spring', stiffness: 300, damping: 25 }}
              onClick={() => setSelectedChapterId(null)}
              title="परत जा"
              aria-label="परत जा (Back to Index)"
              className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#D95D39] hover:text-[#FDFCFB] cursor-pointer shrink-0"
            >
              <ArrowLeft size={16} />
              <span className="hidden lg:inline">Back to Index</span>
              <span className="sr-only">परत जा</span>
            </motion.button>
          )}

          <div
            onClick={() => setSelectedChapterId(null)}
            className="flex items-center gap-2.5 sm:gap-3 cursor-pointer select-none min-w-0"
          >
            <ShivmudraEmblem size={32} />
            <div className="min-w-0">
              <div className="flex items-center gap-2">
                <span className="font-serif font-medium text-base tracking-normal text-[#FDFCFB] whitespace-nowrap">
                  Itihas Swadhay
                </span>
                <span className="hidden xl:inline px-2 py-0.5 text-[10px] font-medium rounded-full bg-[#161622] text-[#C5A059] border border-[#C5A059]/25 whitespace-nowrap">
                  Class 10
                </span>
                <span className="sr-only">इतिहास स्वाध्याय इयत्ता १० वी</span>
              </div>
              <span className="text-[11px] text-[#8E887F] font-marathi-serif hidden sm:block whitespace-nowrap">
                इतिहास व राज्यशास्त्र अभ्यासपीठ
              </span>
            </div>
          </div>
        </div>

        {/* Center Navigation: Top-Level View Switcher & Chapter Quick Selector */}
        <div className="order-3 md:order-2 w-full md:w-auto h-11 md:h-auto border-t border-[rgba(255,255,255,0.06)] md:border-t-0 flex items-center justify-center gap-2 lg:gap-3 min-w-0 md:flex-1">
          {/* Top-Level Tab Controller: Chapters vs Board Papers */}
          <div
            role="tablist"
            aria-label="Main Section Navigation"
            className="flex items-center gap-1 bg-[#0E0E14] p-0.5 sm:p-1 rounded-full border border-[rgba(255,255,255,0.08)] select-none max-w-full overflow-x-auto scrollbar-none"
          >
            <button
              type="button"
              role="tab"
              aria-selected={activeViewTab === 'chapters'}
              onClick={() => {
                setActiveViewTab('chapters')
                setSelectedChapterId(null)
              }}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeViewTab === 'chapters'
                  ? 'bg-[#121218] text-[#FDFCFB] border border-[#C5A059]/40'
                  : 'text-[#A8A29E] hover:text-[#FDFCFB] border border-transparent'
              }`}
            >
              <BookOpen size={13} className={activeViewTab === 'chapters' ? 'text-[#C5A059]' : 'text-[#8E887F]'} />
              <span>Chapters</span>
              <span className="font-mono text-[10px] text-[#A8A29E]">(14)</span>
            </button>

            <button
              type="button"
              role="tab"
              aria-selected={activeViewTab === 'board_papers'}
              onClick={() => {
                setActiveViewTab('board_papers')
              }}
              className={`flex items-center gap-1 sm:gap-1.5 px-2.5 sm:px-3.5 py-1 sm:py-1.5 text-[11px] sm:text-xs font-semibold uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap shrink-0 ${
                activeViewTab === 'board_papers'
                  ? 'bg-[#121218] text-[#FDFCFB] border border-[#C5A059]/40'
                  : 'text-[#A8A29E] hover:text-[#FDFCFB] border border-transparent'
              }`}
            >
              <FileText size={13} className={activeViewTab === 'board_papers' ? 'text-[#C5A059]' : 'text-[#8E887F]'} />
              <span>Board Papers</span>
              <span className="font-mono text-[10px] text-[#A8A29E]">(2016–2025)</span>
            </button>

          </div>

          {/* Chapter Subject Quick Selector (Visible when on Chapters view) */}
          {activeViewTab === 'chapters' && (
            <div className="hidden lg:flex items-center gap-1 bg-[#0E0E14] p-1 rounded-full border border-[rgba(255,255,255,0.08)] shrink-0">
              <button
                onClick={() => {
                  setActiveSubject('all')
                  useStudyStore.getState().setActiveSubjectFilter('all')
                  setSelectedChapterId(null)
                }}
                className={`px-2.5 xl:px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  currentSubject === 'all'
                    ? 'bg-[#D95D39] text-white'
                    : 'text-[#A8A29E] hover:text-[#FDFCFB]'
                }`}
              >
                All (14)
              </button>
              <button
                onClick={() => {
                  setActiveSubject('history')
                  useStudyStore.getState().setActiveSubjectFilter('history')
                  setSelectedChapterId(null)
                }}
                className={`px-2.5 xl:px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  currentSubject === 'history'
                    ? 'bg-[#D95D39] text-white'
                    : 'text-[#A8A29E] hover:text-[#FDFCFB]'
                }`}
              >
                History (9)
              </button>
              <button
                onClick={() => {
                  setActiveSubject('political_science')
                  useStudyStore.getState().setActiveSubjectFilter('political_science')
                  setSelectedChapterId(null)
                }}
                className={`px-2.5 xl:px-3 py-1 text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer whitespace-nowrap ${
                  currentSubject === 'political_science'
                    ? 'bg-[#D95D39] text-white'
                    : 'text-[#A8A29E] hover:text-[#FDFCFB]'
                }`}
              >
                Pol Sci (5)
              </button>
            </div>
          )}
        </div>

        {/* Right Action Tools */}
        <div className="order-2 md:order-3 h-14 md:h-auto flex items-center gap-2 sm:gap-3 shrink-0">
          <motion.button
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 300, damping: 25 }}
            onClick={() => setIsSearchOpen(true)}
            title="शोधा... (Search Syllabus)"
            aria-label="शोधा... (Search Syllabus)"
            className="flex items-center gap-2 bg-[#121218] hover:bg-[#1A1A24] text-[#FDFCFB] border border-[rgba(255,255,255,0.1)] px-3 xl:px-3.5 py-1.5 rounded-full text-xs cursor-pointer"
          >
            <Search size={14} className="text-[#C5A059]" />
            <span className="hidden xl:inline text-[#A8A29E] whitespace-nowrap">Search Syllabus...</span>
            <span className="sr-only">शोधा...</span>
            <kbd className="hidden xl:inline ml-1 px-1.5 py-0.5 text-[10px] bg-[#070709] rounded border border-[rgba(255,255,255,0.12)] text-[#A8A29E]">
              ⌘K
            </kbd>
          </motion.button>

          {bookmarks.size > 0 && (
            <div className="flex items-center gap-1.5 text-xs text-[#3EA890] font-mono bg-[#121218] border border-[rgba(255,255,255,0.1)] px-2.5 sm:px-3 py-1.5 rounded-full">
              <Bookmark size={13} fill="currentColor" />
              <span>{bookmarks.size}</span>
            </div>
          )}
        </div>
      </nav>
    </header>
  )
}
