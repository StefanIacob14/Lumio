import { TESTIMONIALS } from '/src/data/content.js';

export default function Testimonials() {
  return (
    <section className="testimonials-section flex flex-col items-center
      gap-12 mt-10 md:mt-15">
      {/* Testimonials Section Header */}
      <header className="testimonials-header flex flex-col items-center
        gap-2.5 md:gap-7 pointer-events-none">

        {/* Testimonials Header Title */}
        <h1 className="testimonials-title font-serif text-zinc-100 font-black
          text-2xl tracking-wide md:text-5xl">Real teams. Real results.</h1>

        {/* Testimonials Header Subtitle */}
        <h2 className="testimonials-subtitle text-zinc-500 md:text-lg">Don't take our words for it!</h2>
      </header>

      {/* Testimonials Section Main */}
      <main className="testimonials-main flex flex-col gap-5 md:flex-row
        md: justify-evenly md:w-dvw md:overflow-x-scroll md:scrollbar-none
        md:px-5 xl:justify-center xl:gap-15">
        {TESTIMONIALS.map(testimonial =>
          <div key={testimonial.id} className={`testimonial-${testimonial.id}
            bg-zinc-900 border border-zinc-700 rounded-lg size-70 p-7
            flex flex-col items-start gap-5 md:shrink-0
            hover:border-amber-400/70 transition duration-300`}>
            {/* Testimonial Stars */}
            <p className={`testimonial-${testimonial.id}-stars text-sm
              md:text-lg pointer-events-none`}>⭐⭐⭐⭐⭐</p>
            {/* Testimonial Quote */}
            <p className={`testimonial-${testimonial.id}-quote text-zinc-400
              text-sm italic leading-7 md:text-base pointer-events-none`}>"{testimonial.quote}"</p>
            {/* Testimonial Author */}
            <div className={`testimonial-${testimonial.id}-author flex
              items-center gap-3.5 mt-5 pointer-events-none`}>
              {/* Testimonial Author Initials */}
              <span className={`testimonial-${testimonial.id}-author-initials
                relative bg-amber-400/10 border border-amber-400/50
                rounded-full p-5`}>
                <p className="absolute top-1/2 -translate-y-1/2
                 -translate-x-1/2 text-amber-400
                  font-bold text-sm md:text-base">{testimonial.initials}</p>
              </span>
              <div>
                {/* Testimonial Author Name */}
                <p className={`testimonial-${testimonial.id}-author-name
                  text-zinc-100 md:text-lg lg:text-base`}>{testimonial.name}</p>
                {/* Testimonial Author Role */}
                <p className={`testimonial-${testimonial.id}-author-role
                  text-zinc-600 text-sm md:text-base lg:text-sm`}>{testimonial.role}</p>
              </div>
            </div>
          </div>
        )}
      </main>
    </section>
  )
}
