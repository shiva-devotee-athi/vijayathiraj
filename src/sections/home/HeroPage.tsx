import { motion, useScroll, useSpring, useTransform, type Variants } from "framer-motion";
import { useRef } from "react";
import { useTranslation } from "react-i18next";
import { socialIcons } from "@/data/navigation";
import Image from "next/image";

export default function HeroPage() {
  const ref = useRef(null);
  const { t } = useTranslation();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });

  // Apply easing to make motion smoother
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 100,
    damping: 30,
    mass: 0.8,
  });

  // const backgroundY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  // const textY = useTransform(scrollYProgress, [0, 1], ["0%", "150%"]);
  // const fontSize = useTransform(scrollYProgress, [0, 1], ["6em", "3.5em"]);
  const slideUP = useTransform(smoothProgress, [0, 1], ["0%", "-150%"]);
  const slideDown = useTransform(smoothProgress, [0, 1], ["0%", "150%"]);

  const fadeIn: Variants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  const slideUpAndFade: Variants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: "easeOut" },
    },
  };

  return (
    <div
      id="hero"
      ref={ref}
      className="w-full overflow-hidden relative grid place-items-center container h-[100svh] min-h-[530px] "
      style={{ height: "calc(100vh - 70px)" }}
    >
      <div className="grid grid-cols-1 md:grid-cols-2 w-full">
        <div className="justify-between order-2 md:order-1 items-center flex md:hidden">
          <div className="flex flex-col justify-center items-center w-full">
            <motion.h1
              className="banner-title slide-up-and-fade leading-[.95] mt-0 my-3 text-2xl xs:text-3xl font-anton"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              <span className="text-primary font-bold text-amber-700 dark:text-amber-500">
                {t("FULL STACK")}
              </span>{" "}
              <span className="font-bold">{t("Developer")}</span>
              <br />
            </motion.h1>
            <motion.p
              className="banner-description slide-up-and-fade mt-0 my-3 text-sm text-center text-muted-foreground"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              {t('Driven by Logic. Defined by Adaptability.')}
            </motion.p>
            <motion.p
              className="banner-description slide-up-and-fade mt-0 my-3 text-xs text-center text-muted-foreground"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              {t("Hi! I'm")}{" "}
              <span className="font-medium text-amber-700 dark:text-amber-500">Vijay Athiraj</span>
              .{" "}
              {t(
                "a developer who thrives where design meets data. After years of perfecting the Frontend, I stepped into the Backend trenches to ensure seamless system continuity. Today, I leverage a deep stack including Node.js, Sequelize, and Cloud Infrastructure to build applications that are as powerful on the inside as they are beautiful on the outside."
              )}
            </motion.p>
          </div>
        </div>

        <div className="max-md:pb-10 order-2 md:order-1 justify-between items-center max-md:flex-col hidden md:flex">
          <div className="max-md:grow max-md:flex flex-col justify-center items-start me-auto max-w-[544px]">
            <motion.h1
              className="banner-title slide-up-and-fade leading-[.95] text-5xl lg:text-[70px] font-anton"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              <span className="text-primary font-bold text-amber-700 dark:text-amber-500">
                {t("FULL STACK")}
              </span>
              <br />
              <span className="ml-4 font-bold">{t("DEVELOPER")}</span>
              <br />
            </motion.h1>
            <motion.p
              className="banner-description slide-up-and-fade mt-4 text-xl text-muted-foreground"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              {t('Driven by Logic. Defined by Adaptability.')}
            </motion.p>
            <motion.p
              className="banner-description slide-up-and-fade mt-4 text-base text-muted-foreground"
              variants={slideUpAndFade}
              initial="hidden"
              animate="visible"
            >
              {t("Hi! I'm")}{" "}
              <span className="font-medium text-amber-700 dark:text-amber-500">
                Vijay Athiraj.{" "}
              </span>
              {t(
                "a developer who thrives where design meets data. After years of perfecting the Frontend, I stepped into the Backend trenches to ensure seamless system continuity. Today, I leverage a deep stack including Node.js, Sequelize, and Cloud Infrastructure to build applications that are as powerful on the inside as they are beautiful on the outside."
              )}
            </motion.p>

            <div className="flex space-x-4 mt-9 vj-pf-social-icons">
              {socialIcons.map(({ href, icon, ariaLabel }, index) => (
                <motion.a
                  key={index}
                  href={href}
                  variants={fadeIn}
                  initial="hidden"
                  animate="visible"
                  transition={{ delay: index * 0.1 }}
                  aria-label={ariaLabel}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <span className="text-xl">{icon}</span>
                </motion.a>
              ))}
            </div>
          </div>
        </div>

        <div className="w-full order-1 md:order-2 justify-center flex">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            variants={{
              visible: { opacity: 1, translateY: 0 },
              hidden: { opacity: 0, translateY: -350 },
            }}
            style={{ translateY: slideUP }}
          >
            <Image
              src="/images/hero/Obito-Piece-1.webp"
              className="w-full max-h-[45vh] md:max-h-[60vh]"
              width={100}
              height={100}
              sizes="(max-width: 768px) 100vw, 70vh"
              priority
              loading="eager"
              alt="Digital artwork of Obito from Naruto Piece 1"
            />
          </motion.div>
          <div className="flex flex-row items-end pb-8">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: false }}
              transition={{
                type: "spring",
                stiffness: 100,
                damping: 15,
                duration: 0.5,
              }}
              variants={{
                visible: { opacity: 1, translateX: 0 },
                hidden: { opacity: 0, translateX: -10 },
              }}
            >
              <Image
                src="/images/hero/Obito-Piece-2.webp"
                className="w-full h-[55vh] md:h-[70vh] object-cover"
                width={100}
                height={100}
                sizes="(max-width: 768px) 100vw, 70vh"
                priority
                alt="Digital artwork of Obito from Naruto Piece 2"
                loading="eager"
              // srcSet="
              //   /vijayathiraj/assets/Obito-Piece-2-480w.webp 480w,
              //   /vijayathiraj/assets/Obito-Piece-2-768w.webp 768w,
              //   /vijayathiraj/assets/Obito-Piece-2-1280w.webp 1280w
              // "
              // sizes="(max-width: 768px) 100vw, 70vh"
              />
            </motion.div>
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              variants={{
                visible: { opacity: 1, translateY: 0 },
                hidden: { opacity: 0, translateY: 350 },
              }}
              style={{ translateY: slideDown }}
            >
              <Image
                src="/images/hero/Obito-Piece-3.webp"
                className="w-full max-h-[45vh] md:max-h-[60vh]"
                width={100}
                height={100}
                sizes="(max-width: 768px) 100vw, 70vh"
                priority
                loading="eager"
                alt="Digital artwork of Obito from Naruto Piece 3"
              />
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
