// import React from "react";
// import { motion } from "framer-motion";
// import { useInView } from "react-intersection-observer";

// const photos = [
//   { img: "images/us1.jpg", caption: "my favorite day", h: 320 },
//   { img: "images/us2.jpg", caption: "you looked so happy here", h: 220 },
//   { img: "images/us3.jpg", caption: "Nairobi nights", h: 280 },
//   { img: "images/us4.jpg", caption: "our chaos", h: 250 },
//   { img: "images/us5.jpg", caption: "still one of my favorites", h: 350 },
//   { img: "images/us6.jpg", caption: "your laugh", h: 210 },
//   { img: "images/us7.jpg", caption: "favorite human", h: 400 },
//   { img: "images/us8.jpg", caption: "us, always", h: 230 },
// ];

// function Photo({ photo, index }) {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.15 });

//   return (
//     <motion.div
//       ref={ref}
//       className="relative group overflow-hidden cursor-pointer mb-4"
//       style={{ height: photo.h }}
//       initial={{ opacity: 0, y: 50 }}
//       animate={inView ? { opacity: 1, y: 0 } : {}}
//       transition={{
//         duration: 0.85,
//         delay: (index % 3) * 0.12,
//         ease: [0.16, 1, 0.3, 1],
//       }}
//       whileHover={{ scale: 1.015 }}
//     >
//       {/* Fallback bg */}
//       <div className="absolute inset-0 bg-green-mid flex items-center justify-center text-gold/10 font-serif text-5xl">
//         📷
//       </div>

//       {/* Photo — fully contained, cropped to fixed height */}
//       <img
//         src={photo.img}
//         alt={photo.caption}
//         style={{
//           position: "absolute",
//           inset: 0,
//           width: "100%",
//           height: "100%",
//           objectFit: "cover",
//           objectPosition: "center top",
//           display: "block",
//         }}
//         onError={(e) => { e.target.style.display = "none"; }}
//       />

//       {/* Hover gradient + caption */}
//       <motion.div
//         className="absolute inset-0 bg-gradient-to-t from-ink/90 via-ink/20 to-transparent flex flex-col justify-end p-5"
//         initial={{ opacity: 0 }}
//         whileHover={{ opacity: 1 }}
//         transition={{ duration: 0.35 }}
//       >
//         <p className="font-serif italic text-gold-light text-lg">{photo.caption}</p>
//       </motion.div>

//       {/* Corner accent on hover */}
//       <div className="absolute top-3 left-3 w-5 h-5 border-l border-t border-gold/0 group-hover:border-gold/50 transition-colors duration-500" />
//       <div className="absolute bottom-3 right-3 w-5 h-5 border-r border-b border-gold/0 group-hover:border-gold/50 transition-colors duration-500" />
//     </motion.div>
//   );
// }

// export default function UsSection() {
//   const { ref, inView } = useInView({ triggerOnce: true, threshold: 0.2 });

//   // Split into 3 columns
//   const col1 = photos.filter((_, i) => i % 3 === 0);
//   const col2 = photos.filter((_, i) => i % 3 === 1);
//   const col3 = photos.filter((_, i) => i % 3 === 2);

//   return (
//     <section className="bg-ink py-28 px-6 overflow-hidden">
//       {/* Header */}
//       <div ref={ref} className="text-center mb-20">
//         <motion.p
//           className="font-sans text-[10px] tracking-mega text-gold uppercase mb-5"
//           initial={{ opacity: 0 }}
//           animate={inView ? { opacity: 1 } : {}}
//           transition={{ duration: 0.8 }}
//         >
//           03 — Us
//         </motion.p>
//         <motion.h2
//           className="font-serif font-semibold text-cream leading-[0.9]"
//           style={{ fontSize: "clamp(44px, 9vw, 88px)" }}
//           initial={{ opacity: 0, y: 30 }}
//           animate={inView ? { opacity: 1, y: 0 } : {}}
//           transition={{ duration: 1, delay: 0.15, ease: [0.16, 1, 0.3, 1] }}
//         >
//           Our<br />Story
//         </motion.h2>

//         {/* Gold line */}
//         <motion.div
//           className="mx-auto mt-8 h-px bg-gradient-to-r from-transparent via-gold/50 to-transparent max-w-xs"
//           initial={{ scaleX: 0 }}
//           animate={inView ? { scaleX: 1 } : {}}
//           transition={{ duration: 1.2, delay: 0.4 }}
//         />
//       </div>

//       {/* Masonry 3-col */}
//       <div className="max-w-5xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4 items-start">
//         <div>
//           {col1.map((p, i) => <Photo key={i} photo={p} index={i * 3} />)}
//         </div>
//         <div className="md:mt-10">
//           {col2.map((p, i) => <Photo key={i} photo={p} index={i * 3 + 1} />)}
//         </div>
//         <div className="md:mt-5">
//           {col3.map((p, i) => <Photo key={i} photo={p} index={i * 3 + 2} />)}
//         </div>
//       </div>

//       {/* Floating labels */}
//       <motion.div
//         className="flex gap-8 md:gap-16 justify-center flex-wrap mt-20"
//         initial={{ opacity: 0 }}
//         whileInView={{ opacity: 1 }}
//         viewport={{ once: true, amount: 0.4 }}
//         transition={{ duration: 1 }}
//       >
//         {["Nairobi nights", "our chaos", "your laugh", "favorite human"].map((label, i) => (
//           <motion.span
//             key={i}
//             className="font-serif italic text-gold/30 text-lg"
//             animate={{ y: [0, -6, 0] }}
//             transition={{ duration: 4 + i * 0.5, repeat: Infinity, ease: "easeInOut", delay: i * 0.4 }}
//           >
//             {label}
//           </motion.span>
//         ))}
//       </motion.div>
//     </section>
//   );
// }
import React from "react";
import { motion } from "framer-motion";
import { useInView } from "react-intersection-observer";

const photos = [
  { img: "/images/us1.jpg", caption: "my favorite day" },
  { img: "/images/us2.jpg", caption: "you looked so happy here" },
  { img: "/images/us3.jpg", caption: "Nairobi nights" },
  { img: "/images/us4.jpg", caption: "our chaos" },
  { img: "/images/us5.jpg", caption: "still one of my favorites" },
  { img: "/images/us6.jpg", caption: "your smile" },
  { img: "/images/us7.jpg", caption: "favorite human" },
  { img: "/images/us8.jpg", caption: "us, always" },
];

function Photo({ photo, index }) {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.15,
  });

  return (
    <motion.div
      ref={ref}
      className="relative group overflow-hidden rounded-sm mb-4 break-inside-avoid"
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{
        duration: 0.8,
        delay: index * 0.08,
      }}
    >
      <div className="relative overflow-hidden">
        <motion.img
          src={photo.img}
          alt={photo.caption}
          className="w-full h-auto block"
          onError={(e) => {
            e.target.style.display = "none";
          }}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.5 }}
        />

        {/* Overlay */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex items-end p-5"
          initial={{ opacity: 0 }}
          whileHover={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          <p className="font-serif italic text-gold-light text-lg">
            {photo.caption}
          </p>
        </motion.div>

        {/* Corner accents */}
        <div className="absolute top-4 left-4 w-5 h-5 border-l border-t border-gold/0 group-hover:border-gold/60 transition-all duration-500" />
        <div className="absolute bottom-4 right-4 w-5 h-5 border-r border-b border-gold/0 group-hover:border-gold/60 transition-all duration-500" />
      </div>
    </motion.div>
  );
}

export default function UsSection() {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });

  return (
    <section className="bg-ink py-20 md:py-28 px-5 md:px-8 overflow-hidden">
      {/* Header */}
      <div ref={ref} className="text-center mb-16 md:mb-20">
        <motion.p
          className="font-sans text-[10px] tracking-[0.35em] uppercase text-gold mb-5"
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          03 — Us
        </motion.p>

        <motion.h2
          className="font-serif text-cream leading-[0.9]"
          style={{ fontSize: "clamp(42px,8vw,88px)" }}
          initial={{ opacity: 0, y: 25 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{
            duration: 1,
            delay: 0.15,
          }}
        >
          Our
          <br />
          Story
        </motion.h2>

        <motion.div
          className="mx-auto mt-8 h-px max-w-xs bg-gradient-to-r from-transparent via-gold/50 to-transparent"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{
            duration: 1.2,
            delay: 0.4,
          }}
        />
      </div>

      {/* Responsive Masonry */}
      <div className="max-w-6xl mx-auto columns-1 sm:columns-2 lg:columns-3 gap-4">
        {photos.map((photo, index) => (
          <Photo key={index} photo={photo} index={index} />
        ))}
      </div>

      {/* Floating labels */}
      <motion.div
        className="flex justify-center flex-wrap gap-6 md:gap-12 mt-16 md:mt-24"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
      >
        {[
          "Nairobi nights",
          "our chaos",
          "your laugh",
          "favorite human",
        ].map((label, i) => (
          <motion.span
            key={i}
            className="font-serif italic text-gold/30 text-base md:text-lg"
            animate={{ y: [0, -8, 0] }}
            transition={{
              duration: 4 + i,
              repeat: Infinity,
              ease: "easeInOut",
            }}
          >
            {label}
          </motion.span>
        ))}
      </motion.div>
    </section>
  );
}