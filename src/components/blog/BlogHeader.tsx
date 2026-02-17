'use client'

import React, { useState } from 'react'
import SearchIcon from '@/components/icons/SearchIcon'

interface BlogHeaderProps {
  onSearch?: (query: string) => void
  placeholder?: string
}

const BlogHeader = ({
  onSearch,
  placeholder = 'Search Blog',
}: BlogHeaderProps) => {
  const [query, setQuery] = useState('')

  const handleSearch = () => {
    onSearch?.(query.trim())
  }

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') handleSearch()
  }

  return (
    <section>
      <div className="container" data-sttr-wrapper>
        <div className="text-center pt-16 md:pt-20 lg:pt-25">

          <h1 className="font-bold pb-10" data-sttr-card>
            Blog &amp; Articles
          </h1>

          <div
            className="mx-auto w-full max-w-125 sm:max-w-100 md:w-120 lg:w-142"
            data-sttr-card
          >
            <div className="relative">
              <label htmlFor="blog-search" className="sr-only">
                Search blog
              </label>
              <input
                id="blog-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                onKeyDown={handleKeyDown}
                placeholder={placeholder}
                className="w-full bg-text-primary px-5 py-3.5 pr-14 rounded-full text-base text-title placeholder-[#999999] focus:outline-none focus:ring-2 focus:ring-primary transition"
              />
              <button
                type="button"
                onClick={handleSearch}
                aria-label="Search"
                className="absolute right-5 top-1/2 -translate-y-1/2 cursor-pointer text-title hover:text-primary transition"
              >
                <SearchIcon />
              </button>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default BlogHeader