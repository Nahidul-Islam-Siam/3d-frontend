import { motion } from 'framer-motion';

import imgAtHome from '@/assets/how-we-serve/a-new-begining/image 50 copy.png';
import imgOutWorld from '@/assets/how-we-serve/a-new-begining/image 50 copy 2.png';
import imgLittleExtras from '@/assets/how-we-serve/a-new-begining/image 50 copy 3.png';

interface CollectionCard {
  id: string;
  title: string;
  description: string;
  image: string;
}

const items: CollectionCard[] = [
  {
    id: 'at-home',
    title: 'At Home',
    description: 'Linens, towels, blankets, kitchenware, and household items that make everyday spaces comfortable, functional, and personal.',
    image: imgAtHome,
  },
  {
    id: 'out-in-the-world',
    title: 'Out in the World',
    description: 'Clothing and shoes that support busy mornings, workdays, school days, special occasions, and everything in between.',
    image: imgOutWorld,
  },
  {
    id: 'the-little-extras',
    title: 'The Little Extras',
    description: 'Practical everyday necessities that make routines smoother and leave more room for enjoying life.',
    image: imgLittleExtras,
  },
];

export interface EverydayCollectionSectionProps {
  id?: string;
  className?: string;
}

export default function EverydayCollectionSection({
  id = 'everyday-collection',
  className = '',
}: EverydayCollectionSectionProps) {
  return (
    <section
      id={id}
      className={`relative w-full bg-[#A009E40D] border-y border-[#A009E4]/15 text-[#2C261E] py-16 sm:py-20 lg:py-28 px-6 sm:px-12 lg:px-16 xl:px-20 select-none overflow-hidden ${className}`}
    >
      <div className="relative z-10 w-full max-w-[1420px] mx-auto">
        
        {/* Header Block (Left-Aligned per Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-50px' }}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="text-left mb-12 sm:mb-14"
        >
          <h2
            style={{
              fontFamily: "'Playfair Display', Georgia, serif",
              lineHeight: '1.22',
            }}
            className="text-3xl sm:text-4xl lg:text-[48px] font-semibold tracking-normal text-[#121010] mb-3"
          >
            The Everyday Collection
          </h2>

          <div className="text-[#272624]/80 font-sans font-normal text-[15px] sm:text-[18px] leading-[26px] max-w-xl space-y-1">
            <p>Every home, every wardrobe, and every daily routine tells its own story.</p>
            <p>Here are some of the essentials that help those stories unfold.</p>
          </div>
        </motion.div>

        {/* 3 Clean Photo + Text Items in Row */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-7 lg:gap-8 mb-10 sm:mb-12">
          {items.map((card, idx) => (
            <motion.div
              key={card.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.7, delay: idx * 0.1, ease: [0.16, 1, 0.3, 1] }}
              className="group flex flex-col"
            >
              {/* Photo Header */}
              <div className="w-full aspect-[451/338] rounded-[20px] sm:rounded-[24px] overflow-hidden bg-black/5 relative mb-5 shadow-[0_8px_24px_rgba(44,36,29,0.06)]">
                <img
                  src={card.image}
                  alt={card.title}
                  className="w-full h-full object-cover object-center transform transition-transform duration-500 group-hover:scale-105"
                />
              </div>

              {/* Content */}
              <h3
                style={{ fontFamily: "'Playfair Display', Georgia, serif" }}
                className="text-xl sm:text-[24px] font-bold tracking-normal text-[#121010] mb-2"
              >
                {card.title}
              </h3>
              <p className="text-[#272624]/80 text-[15px] sm:text-[16px] leading-[24px] font-sans font-normal">
                {card.description}
              </p>
            </motion.div>
          ))}
        </div>

        {/* Footnote Under Items (Left-Aligned per Figma) */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: '-30px' }}
          transition={{ duration: 0.7, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="text-left text-[#272624]/80 font-sans text-[15px] sm:text-[17px] leading-[26px] max-w-2xl"
        >
          <p>These aren&apos;t simply items moving from one place to another.</p>
          <p>They&apos;re useful resources finding new purpose within our community.</p>
        </motion.div>

      </div>
    </section>
  );
}
