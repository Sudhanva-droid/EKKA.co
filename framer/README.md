# IKKA Framer Components & Setup Guide

This folder contains standalone, self-contained Framer Code Components for the IKKA Founder-Focused Studio Page.

## Components Included

1. **`ExpandingCarousel.tsx`**
   - Implements the expanding panel carousel for the **Featured Work** section.
   - Pre-configured with IKKA's approved project case studies: _Memora Vacations_, _Dyu Art Cafe_, _Cafe Here & Now_, and _Nayak Labs_.
   - Features customizable property controls in Framer's sidebar: slide list, active panel flex ratio, hover vs click trigger, grayscale dimming, and brand accent colors.
   - Respects `prefers-reduced-motion` and supports mobile touch and keyboard navigation.

2. **`FaqAccordion.tsx`**
   - Implements the accessible Q&A accordion for the **FAQ** section.
   - Pre-loaded with the 5 verified IKKA founder questions and honest answers.
   - Fully customizable colors, borders, typography, and questions via Framer property controls.

## How to Use in Framer

1. Open your Framer project at [framer.com](https://framer.com).
2. In the left assets panel, navigate to **Code** -> click **New Component**.
3. Name the file `ExpandingCarousel.tsx` and paste the entire code from [`framer/ExpandingCarousel.tsx`](./ExpandingCarousel.tsx).
4. Create a second code component named `FaqAccordion.tsx` and paste the code from [`framer/FaqAccordion.tsx`](./FaqAccordion.tsx).
5. Drag and drop both components directly onto your Framer canvas page into their respective sections!
