'use client'

import React, { useState } from 'react'
import Image from 'next/image'
import ReviewStar from '@/components/icons/ReviewStart'
import ChevronLeft from '@/components/icons/ChevronLeft'
import ChevronRight from '@/components/icons/ChevronRight'
import DotsIcon from '@/components/icons/DotsIcon'
import { REVIEWS, HERO_REVIEW, TOTAL_PAGES, Review } from '@/data/reviewsData'

// ─── Sub-components
function ReviewCard({ review }: { review: Review }) {
  return (
    <div data-sttr-card>
      <div className="bg-text-primary p-7 md:p-11 rounded-[40px] hover:bg-primary/40 duration-300 flex flex-col justify-between h-full">
        <div>
          <h4 className="text-title font-bold">{review.title}</h4>
          <p className="pt-7.5 text-title text-base">{review.body}</p>
        </div>
        <div className="flex gap-3 items-center pt-12">
          <Image
            className="max-w-13 rounded-2xl"
            src={review.avatar}
            alt={`Avatar of ${review.author}`}
            width={52}
            height={52}
          />
          <div>
            <p className="text-title font-semibold text-lg">{review.author}</p>
            <p className="text-sm line-clamp-1">{review.role}</p>
          </div>
        </div>
      </div>
    </div>
  )
}

function PaginationButton({
  children,
  isActive,
  onClick,
  'aria-label': ariaLabel,
}: {
  children: React.ReactNode
  isActive?: boolean
  onClick: () => void
  'aria-label'?: string
}) {
  return (
    <li>
      <button
        onClick={onClick}
        aria-label={ariaLabel}
        aria-current={isActive ? 'page' : undefined}
        className={`w-10 h-10 md:w-12 md:h-12 items-center flex justify-center rounded-[10px] md:rounded-2xl cursor-pointer font-semibold text-xl transition duration-300
          ${
            isActive
              ? 'bg-primary text-white'
              : 'bg-text-primary text-title hover:!bg-primary hover:!text-white'
          }`} >
        {children}
      </button>
    </li>
  )
}

// ─── Pagination

function Pagination({
  currentPage,
  totalPages,
  onChange,
}: {
  currentPage: number
  totalPages: number
  onChange: (page: number) => void
}) {
  const handlePrev = () => onChange(Math.max(1, currentPage - 1))
  const handleNext = () => onChange(Math.min(totalPages, currentPage + 1))

  return (
    <nav aria-label="Reviews pagination" data-sttr-wrapper>
      <ul className="flex gap-3 justify-center pt-10 md:pt-20" data-sttr-card>
        <PaginationButton onClick={handlePrev} aria-label="Previous page">
          <ChevronLeft />
        </PaginationButton>

        <PaginationButton
          isActive={currentPage === 1}
          onClick={() => onChange(1)}
          aria-label="Page 1"
        >
          01
        </PaginationButton>

        <PaginationButton
          isActive={currentPage === 2}
          onClick={() => onChange(2)}
          aria-label="Page 2"
        >
          02
        </PaginationButton>

        <li>
          <span className="bg-text-primary w-10 h-10 md:w-12 md:h-12 items-center flex flex-col justify-end pb-4 rounded-[10px] md:rounded-2xl text-title select-none">
            <DotsIcon />
          </span>
        </li>

        <PaginationButton
          isActive={currentPage === totalPages}
          onClick={() => onChange(totalPages)}
          aria-label={`Page ${totalPages}`}
        >
          {String(totalPages).padStart(2, '0')}
        </PaginationButton>

        <PaginationButton onClick={handleNext} aria-label="Next page">
          <ChevronRight />
        </PaginationButton>
      </ul>
    </nav>
  )
}

// ─── Main Component

const ReviewsSectionOne = () => {
  const [currentPage, setCurrentPage] = useState(1)

  return (
    <section className="border-t border-card-border section-spacing overflow-hidden">
      <div className="container">

        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7.5" data-sttr-wrapper>
          <div
            className="bg-primary p-7 md:p-11 rounded-[40px] text-center"
            data-sttr-card
          >
            <div className="flex justify-center">
              <ReviewStar />
            </div>
            <h3 className="text-white font-bold pt-7">
              Trusted by Thousands of Users &amp; Families
            </h3>
            <p className="text-gray-50 pt-4 text-base md:text-lg">
              At Clinvero, we&apos;re proud to have earned the long-term confidence of
              patients, caregivers, and families seeking reliable, secure, and
              accessible digital health management across the globe.
            </p>
          </div>

          <div
            className="xl:col-span-2 flex flex-col justify-between bg-title p-7 md:p-11 rounded-[40px] gap-12.5"
            data-sttr-card
          >
            <h3 className="text-white font-bold">{HERO_REVIEW.body}</h3>
            <div className="flex gap-3 items-center">
              <Image
                className="max-w-15 rounded-2xl"
                src={HERO_REVIEW.avatar}
                alt={`Avatar of ${HERO_REVIEW.author}`}
                width={60}
                height={60}
              />
              <div>
                <p className="text-white font-semibold text-lg">
                  {HERO_REVIEW.author}
                </p>
                <p className="text-card-border text-sm line-clamp-1">
                  {HERO_REVIEW.role}
                </p>
              </div>
            </div>
          </div>
        </div>

        <div
          className="pt-10 grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-7.5"
          data-sttr-wrapper
        >
          {REVIEWS.map((review) => (
            <ReviewCard key={review.id} review={review} />
          ))}
        </div>

        <Pagination
          currentPage={currentPage}
          totalPages={TOTAL_PAGES}
          onChange={setCurrentPage}
        />

      </div>
    </section>
  )
}

export default ReviewsSectionOne