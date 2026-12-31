"use client";
import React, { useState } from "react";
import { motion, type Variants } from "framer-motion";
import { useTranslation } from "react-i18next";
import { books } from "@/data/information";
import Image from "next/image";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, A11y } from "swiper/modules";
import "swiper/swiper-bundle.css";
// import "swiper/css";
// import "swiper/css/navigation";

const slideUpAndFade: Variants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

const bookVariants: Variants = {
  hidden: { opacity: 0, scale: 0.9, y: 30 },
  visible: (i: number) => ({
    opacity: 1,
    scale: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.5,
      type: "spring",
      stiffness: 100,
      damping: 12,
    },
  }),
};

const Bookpage: React.FC = () => {
  const { t } = useTranslation();
  const [activeIndex, setActiveIndex] = useState(0);
  return (
    <section
      id="books"
      className="bg-gray-100 dark:bg-transparent vj-pf-bottom-section"
    >
      <div className="container">
        <div className="heading-section mb-12 text-center">
          <motion.h1
            className="big big-2 text-[#d3d4d5] dark:text-[#303030]"
            variants={slideUpAndFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {t("Beliefs")}
          </motion.h1>
          <motion.h2
            className="mb-4 text-black dark:text-white relative z-1"
            variants={slideUpAndFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {t("Books")}
          </motion.h2>
          <motion.p
            className="text-gray-600 dark:text-white/45 mt-4"
            variants={slideUpAndFade}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.3 }}
          >
            {t(
              "I’m a beginner in reading, but it has slowly become a habit I truly enjoy. I was inspired to start this journey by my colleague Rajapandeeswaran. These days, I love reading during quiet moments—especially at bedtime, while traveling, or in peaceful places surrounded by nature. Each book I pick adds something new to my thoughts and perspective.",
            )}
          </motion.p>
        </div>
        {/* Animated Book Gallery */}
        <div className="relative px-4 md:px-0">
          <Swiper
            modules={[Navigation, A11y]}
            navigation={{
              nextEl: ".book-swiper-next",
              prevEl: ".book-swiper-prev",
            }}
            loop={books.length > 4}
            spaceBetween={20}
            slidesPerView={1}
            breakpoints={{
              640: { slidesPerView: 1, spaceBetween: 20 },
              768: { slidesPerView: 2, spaceBetween: 24 },
              1024: { slidesPerView: 3, spaceBetween: 24 },
              1280: { slidesPerView: 4, spaceBetween: 28 },
            }}
            // className="!overflow-visible"
          >
            {books.map((book, index) => (
              <SwiperSlide key={`${book.title}-${index}`} className="h-auto">
                <motion.div
                  custom={index}
                  variants={bookVariants}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true, amount: 0.1 }}
                  whileHover={{ y: -8, transition: { duration: 0.2 } }}
                  className="group h-full overflow-hidden rounded-2xl border border-gray-100 bg-white shadow-lg transition-shadow duration-300 hover:shadow-2xl hover:shadow-amber-500/20 dark:border-gray-800/50 dark:bg-[#1a1a1a] dark:hover:shadow-amber-500/10"
                >
                  {/* Book Cover */}
                  <div className="relative aspect-[3/4] w-full overflow-hidden bg-gray-200 dark:bg-gray-800">
                    <Image
                      src={book.image}
                      alt={book.title}
                      fill
                      sizes="(max-width: 639px) 85vw, (max-width: 767px) 85vw, (max-width: 1023px) 42vw, (max-width: 1279px) 30vw, 23vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      loading="lazy"
                    />

                    {/* Image Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

                    {/* Reading Badge */}
                    {book.status === "reading" && (
                      <div className="absolute right-4 top-4">
                        <span className="rounded-full border border-amber-400/20 bg-amber-500/90 px-3 py-1 text-xs font-bold text-white shadow-md backdrop-blur-sm">
                          {t("Reading")}
                        </span>
                      </div>
                    )}
                  </div>

                  {/* Book Details */}
                  <div className="flex min-h-[125px] flex-col bg-white p-5 dark:bg-[#1a1a1a]">
                    <h3 className="mb-3 line-clamp-2 text-lg font-bold leading-tight text-gray-900 dark:text-white">
                      {book.title}
                    </h3>

                    <p className="mt-auto flex items-center gap-2 text-sm font-medium text-gray-500 dark:text-gray-400">
                      <span className="inline-block h-[1px] w-5 bg-amber-500" />
                      {book.author}
                    </p>
                  </div>
                </motion.div>
              </SwiperSlide>
            ))}
          </Swiper>
          {/* <div className="flex justify-between"> */}
            {/* Previous Button */}
            <button
              type="button"
              aria-label="Previous books"
              className="book-swiper-prev !absolute !left-0 !top-1/2 !z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md transition-all duration-200 hover:scale-110 hover:bg-amber-500 hover:text-white disabled:pointer-events-none disabled:opacity-40 dark:border-gray-700 dark:bg-[#1a1a1a] dark:text-gray-200 dark:hover:bg-amber-500 sm:h-11 sm:w-11"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>

            {/* Next Button */}
            <button
              type="button"
              aria-label="Next books"
              className="book-swiper-next !absolute !right-0 !top-1/2 !z-20 flex h-10 w-10 -translate-y-1/2 items-center justify-center rounded-full border border-gray-200 bg-white text-gray-700 shadow-md transition-all duration-200 hover:scale-110 hover:bg-amber-500 hover:text-white disabled:pointer-events-none disabled:opacity-40 dark:border-gray-700 dark:bg-[#1a1a1a] dark:text-gray-200 dark:hover:bg-amber-500 sm:h-11 sm:w-11"
            >
              <svg
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <path d="m9 18 6-6-6-6" />
              </svg>
            </button>
          {/* </div> */}
        </div>
      </div>
    </section>
  );
};

export default Bookpage;
