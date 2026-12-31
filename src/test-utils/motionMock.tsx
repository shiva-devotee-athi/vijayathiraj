import React, { createElement, forwardRef } from "react";

// Renders motion.<tag> as a plain <tag>, without animation-only props.
const MOTION_PROPS = [
  "variants", "initial", "animate", "exit", "transition", "whileInView",
  "whileHover", "viewport", "layout", "layoutId", "custom",
];

// Cached so each tag keeps one identity and is not remounted on every render.
const cache: Record<string, any> = {};

export const motion: any = new Proxy(
  {},
  {
    get: (_target, tag: string) =>
      (cache[tag] ??= forwardRef((props: any, ref) => {
        const clean = { ...props };
        MOTION_PROPS.forEach((key) => delete clean[key]);
        return createElement(tag, { ...clean, ref });
      })),
  },
);

export const AnimatePresence = ({ children }: any) => <>{children}</>;
export const useInView = () => true;
export const useScroll = () => ({ scrollYProgress: 0 });
export const useSpring = (value: any) => value;
export const useTransform = (_value: any, _input: any, output: any[]) => output[0];
