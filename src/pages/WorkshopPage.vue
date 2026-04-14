<template>
  <AppNav />

  <main class="pt-[65px]">

    <!-- ─────────────────────────────────────────── -->
    <!-- 1. Hero Section                             -->
    <!-- ─────────────────────────────────────────── -->
    <section class="relative h-screen flex items-center justify-center overflow-hidden">
      <!-- Background image -->
      <img
        src="https://picsum.photos/seed/ceramics-workshop/1600/900"
        alt="People at a ceramics workshop"
        class="absolute inset-0 w-full h-full object-cover"
      />
      <!-- Dark overlay -->
      <div class="absolute inset-0 bg-black/40"></div>
      <!-- Grain texture overlay -->
      <div
        class="absolute inset-0 opacity-30 pointer-events-none"
        :style="grainStyle"
      ></div>

      <!-- Centered text -->
      <div class="relative z-10 text-center px-8 max-w-3xl">
        <h1 class="font-headline text-7xl italic text-white leading-none mb-6">
          Learn. Create. Connect.
        </h1>
        <p class="font-body text-xl text-white/85 mb-10">
          Immersive ceramics workshops for all levels — from an afternoon to a full week
        </p>
        <div class="flex items-center justify-center gap-4 flex-wrap">
          <a
            href="#upcoming"
            class="inline-block bg-terracotta text-white px-8 py-4 font-body text-sm tracking-wide hover:bg-terracotta/90 transition-colors duration-300"
          >Browse Workshops</a>
          <a
            href="#upcoming"
            class="inline-block border border-white text-white px-8 py-4 font-body text-sm tracking-wide hover:bg-white/10 transition-colors duration-300"
          >Gift a Workshop</a>
        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 2. Workshop Formats                         -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-parchment py-32">
      <div class="max-w-6xl mx-auto px-8">
        <!-- Header -->
        <p class="text-xs font-body tracking-widest uppercase text-terracotta mb-3">HOW WE WORK</p>
        <h2 class="font-headline text-5xl text-stone-800 mb-16">Choose Your Pace</h2>

        <!-- 3 staggered cards -->
        <div class="grid grid-cols-1 md:grid-cols-3 gap-8 items-start">

          <!-- Card 1: One-Day Intensive -->
          <div class="bg-white border border-stone-200 overflow-hidden mt-8">
            <img
              src="https://picsum.photos/seed/oneday/600/600"
              alt="One-Day Intensive"
              class="w-full aspect-square object-cover"
            />
            <div class="p-8">
              <h3 class="font-headline text-2xl text-stone-800 mb-2">One-Day Intensive</h3>
              <p class="font-body text-sm text-stone-500 mb-1">6 hours · Up to 8 people</p>
              <p class="font-body text-lg text-stone-800 font-semibold mb-6">From €95 per person</p>
              <a href="#upcoming" class="font-body text-sm text-terracotta hover:text-terracotta/70 transition-colors duration-300">Book Now →</a>
            </div>
          </div>

          <!-- Card 2: Weekend Retreat (featured, no stagger) -->
          <div
            class="bg-terracotta text-white overflow-hidden shadow-[15px_15px_30px_rgba(196,98,45,0.3)]"
          >
            <div class="px-8 pt-6">
              <span class="inline-block bg-white/20 text-white text-xs font-body tracking-widest uppercase px-3 py-1 mb-4">Most Popular</span>
            </div>
            <img
              src="https://picsum.photos/seed/weekend/600/600"
              alt="Weekend Retreat"
              class="w-full aspect-square object-cover"
            />
            <div class="p-8">
              <h3 class="font-headline text-2xl text-white mb-2">Weekend Retreat</h3>
              <p class="font-body text-sm text-white/70 mb-1">2 days · Up to 8 people</p>
              <p class="font-body text-lg text-white font-semibold mb-6">From €195 per person</p>
              <a href="#upcoming" class="font-body text-sm text-white hover:text-white/70 transition-colors duration-300">Book Now →</a>
            </div>
          </div>

          <!-- Card 3: Full Week Residency -->
          <div class="bg-white border border-stone-200 overflow-hidden mt-16">
            <img
              src="https://picsum.photos/seed/fullweek/600/600"
              alt="Full Week Residency"
              class="w-full aspect-square object-cover"
            />
            <div class="p-8">
              <h3 class="font-headline text-2xl text-stone-800 mb-2">Full Week Residency</h3>
              <p class="font-body text-sm text-stone-500 mb-1">5 days · Up to 6 people</p>
              <p class="font-body text-lg text-stone-800 font-semibold mb-6">From €450 per person</p>
              <a href="#upcoming" class="font-body text-sm text-terracotta hover:text-terracotta/70 transition-colors duration-300">Book Now →</a>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 3. Experience Section                       -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-stone-50 py-24">
      <div class="max-w-6xl mx-auto px-8">

        <!-- 4-col icon row -->
        <div class="grid grid-cols-2 md:grid-cols-4 gap-8 mb-16 text-center">
          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-terracotta text-4xl">group</span>
            <p class="font-body text-sm text-stone-700">Small Groups (max 8)</p>
          </div>
          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-terracotta text-4xl">inventory_2</span>
            <p class="font-body text-sm text-stone-700">All Materials Included</p>
          </div>
          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-terracotta text-4xl">home</span>
            <p class="font-body text-sm text-stone-700">Take Pieces Home</p>
          </div>
          <div class="flex flex-col items-center gap-3">
            <span class="material-symbols-outlined text-terracotta text-4xl">school</span>
            <p class="font-body text-sm text-stone-700">Expert Guidance</p>
          </div>
        </div>

        <!-- Photo mosaic + text -->
        <div class="mt-16 grid grid-cols-1 md:grid-cols-2 gap-16 items-center">

          <!-- Left: photo mosaic -->
          <div class="relative h-[420px]">
            <img
              src="https://picsum.photos/seed/studio1/500/350"
              alt="Studio atmosphere"
              class="absolute top-0 left-0 w-[75%] object-cover border-4 border-white shadow-lg z-10"
            />
            <img
              src="https://picsum.photos/seed/studio2/400/300"
              alt="Workshop in progress"
              class="absolute top-16 right-0 w-[60%] object-cover border-4 border-white shadow-lg z-20"
            />
            <img
              src="https://picsum.photos/seed/studio3/350/250"
              alt="Clay pieces drying"
              class="absolute bottom-0 left-8 w-[50%] object-cover border-4 border-white shadow-lg z-30"
            />
          </div>

          <!-- Right: text -->
          <div>
            <p class="font-body text-xs text-terracotta tracking-widest uppercase mb-3">THE EXPERIENCE</p>
            <h2 class="font-headline text-4xl text-stone-800 mb-6 leading-tight">
              More than a class — a community
            </h2>
            <p class="font-body text-stone-600 leading-relaxed mb-4">
              Our studio is a place where time slows down. Whether you've never touched clay or you've spent years at the wheel, you'll find your pace here. Our workshops are kept intentionally small — never more than eight participants — so every person gets genuine attention and space to explore.
            </p>
            <p class="font-body text-stone-600 leading-relaxed mb-8">
              We believe making something with your hands changes something in you. There's laughter, the smell of wet earth, the unexpected satisfaction of a thing becoming. You leave with pieces you made — and often, with people you'll come back with.
            </p>
            <blockquote class="border-l-4 border-terracotta pl-6 italic font-headline text-2xl text-stone-700">
              "You don't need experience — just curiosity and open hands."
            </blockquote>
          </div>

        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 4. Upcoming Workshops                       -->
    <!-- ─────────────────────────────────────────── -->
    <section id="upcoming" class="bg-parchment py-24">
      <div class="max-w-6xl mx-auto px-8">
        <h2 class="font-headline text-4xl text-stone-800 mb-12">Upcoming Workshops</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

          <!-- Card 1: Spring Throwing Weekend -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/spring-workshop/600/400"
              alt="Spring Throwing Weekend"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">Weekend</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Spring Throwing Weekend</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                Apr 26–27
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">4 spots remaining</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Book Now</a>
              </div>
            </div>
          </div>

          <!-- Card 2: Intro to Hand-Building -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/handbuilding/600/400"
              alt="Intro to Hand-Building"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">One-Day</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Intro to Hand-Building</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                May 10
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">6 spots remaining</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Book Now</a>
              </div>
            </div>
          </div>

          <!-- Card 3: Glaze & Fire Week -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/glaze-fire/600/400"
              alt="Glaze & Fire Week"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">Full Week</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Glaze &amp; Fire Week</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                May 19–23
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">2 spots remaining</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Book Now</a>
              </div>
            </div>
          </div>

          <!-- Card 4: Summer One-Day Intensive -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/summer-clay/600/400"
              alt="Summer One-Day Intensive"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">One-Day</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Summer One-Day Intensive</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                Jun 7
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">5 spots remaining</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Book Now</a>
              </div>
            </div>
          </div>

          <!-- Card 5: Autumn Full Week -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/autumn-ceramics/600/400"
              alt="Autumn Full Week"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">Full Week</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Autumn Full Week</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                Sep 15–19
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">3 spots remaining</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Book Now</a>
              </div>
            </div>
          </div>

          <!-- Card 6: Private Group Workshop -->
          <div class="bg-white border border-stone-200 overflow-hidden flex flex-col">
            <img
              src="https://picsum.photos/seed/private-group/600/400"
              alt="Private Group Workshop"
              class="w-full h-48 object-cover"
            />
            <div class="p-6 flex flex-col flex-1">
              <span class="inline-block bg-terracotta/10 text-terracotta text-xs font-body px-3 py-1 mb-3 self-start">Private Group</span>
              <h3 class="font-headline text-xl text-stone-800 mb-3">Private Group Workshop</h3>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-1">
                <span class="material-symbols-outlined text-base">calendar_month</span>
                Dates flexible
              </div>
              <div class="flex items-center gap-2 text-stone-500 text-sm font-body mb-3">
                <span class="material-symbols-outlined text-base">location_on</span>
                Copenhagen Studio
              </div>
              <p class="font-body text-xs text-moss font-semibold mb-4">&nbsp;</p>
              <div class="mt-auto">
                <a
                  href="#"
                  class="block w-full bg-terracotta text-white py-3 font-body text-sm text-center hover:bg-terracotta/90 transition-colors duration-300"
                >Enquire Now</a>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 5. Testimonials                             -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-terracotta py-24">
      <div class="max-w-6xl mx-auto px-8">
        <h2 class="font-headline text-4xl text-white text-center mb-12">What Our Students Say</h2>

        <div class="grid grid-cols-1 md:grid-cols-3 gap-8">

          <!-- Testimonial 1 -->
          <div class="bg-white/10 p-8">
            <p class="font-headline text-6xl text-white/30 leading-none mb-4">"</p>
            <p class="font-body text-white italic leading-relaxed mb-6">
              Taking the weekend workshop completely changed how I see making things with my hands. I left with three bowls and a new obsession.
            </p>
            <div class="mt-4">
              <p class="font-body text-sm text-white font-semibold">Maja K.</p>
              <p class="font-body text-xs text-white/80">Weekend Retreat</p>
            </div>
          </div>

          <!-- Testimonial 2 -->
          <div class="bg-white/10 p-8">
            <p class="font-headline text-6xl text-white/30 leading-none mb-4">"</p>
            <p class="font-body text-white italic leading-relaxed mb-6">
              The full week residency was the best decision I've made in years. Small group, incredible guidance, and the most peaceful studio in Copenhagen.
            </p>
            <div class="mt-4">
              <p class="font-body text-sm text-white font-semibold">Thomas R.</p>
              <p class="font-body text-xs text-white/80">Full Week Residency</p>
            </div>
          </div>

          <!-- Testimonial 3 -->
          <div class="bg-white/10 p-8">
            <p class="font-headline text-6xl text-white/30 leading-none mb-4">"</p>
            <p class="font-body text-white italic leading-relaxed mb-6">
              I was terrified I'd be terrible at it. By lunchtime I'd forgotten to be scared. The instructors make everyone feel like a natural.
            </p>
            <div class="mt-4">
              <p class="font-body text-sm text-white font-semibold">Sara M.</p>
              <p class="font-body text-xs text-white/80">One-Day Intensive</p>
            </div>
          </div>

        </div>
      </div>
    </section>

    <!-- ─────────────────────────────────────────── -->
    <!-- 6. FAQ + CTA                                -->
    <!-- ─────────────────────────────────────────── -->
    <section class="bg-stone-50 py-24">
      <div class="max-w-6xl mx-auto px-8">
        <div class="grid grid-cols-1 md:grid-cols-2 gap-16">

          <!-- Left: FAQ -->
          <div>
            <h2 class="font-headline text-4xl text-stone-800 mb-8">Common Questions</h2>

            <!-- FAQ Item 1 -->
            <div class="border-b border-stone-200 py-4">
              <button
                class="w-full flex justify-between items-center text-left"
                @click="faqOpen[0] = !faqOpen[0]"
              >
                <span class="font-body font-semibold text-stone-800">Do I need any experience?</span>
                <span class="material-symbols-outlined text-terracotta text-xl flex-shrink-0 ml-4">
                  {{ faqOpen[0] ? 'expand_less' : 'expand_more' }}
                </span>
              </button>
              <p v-show="faqOpen[0]" class="font-body text-sm text-stone-600 leading-relaxed mt-3">
                Not at all. All our workshops are designed to welcome complete beginners as well as those looking to deepen existing skills. Our instructors tailor guidance to each participant.
              </p>
            </div>

            <!-- FAQ Item 2 -->
            <div class="border-b border-stone-200 py-4">
              <button
                class="w-full flex justify-between items-center text-left"
                @click="faqOpen[1] = !faqOpen[1]"
              >
                <span class="font-body font-semibold text-stone-800">What should I bring?</span>
                <span class="material-symbols-outlined text-terracotta text-xl flex-shrink-0 ml-4">
                  {{ faqOpen[1] ? 'expand_less' : 'expand_more' }}
                </span>
              </button>
              <p v-show="faqOpen[1]" class="font-body text-sm text-stone-600 leading-relaxed mt-3">
                Just yourself and clothes you don't mind getting dirty. All clay, tools, glazes, and firing are included in the workshop price. We also provide aprons.
              </p>
            </div>

            <!-- FAQ Item 3 -->
            <div class="border-b border-stone-200 py-4">
              <button
                class="w-full flex justify-between items-center text-left"
                @click="faqOpen[2] = !faqOpen[2]"
              >
                <span class="font-body font-semibold text-stone-800">Can I book for a group?</span>
                <span class="material-symbols-outlined text-terracotta text-xl flex-shrink-0 ml-4">
                  {{ faqOpen[2] ? 'expand_less' : 'expand_more' }}
                </span>
              </button>
              <p v-show="faqOpen[2]" class="font-body text-sm text-stone-600 leading-relaxed mt-3">
                Yes — we offer private group workshops for birthdays, team events, and hen parties. Contact us to discuss dates and group sizes (up to 12).
              </p>
            </div>

            <!-- FAQ Item 4 -->
            <div class="border-b border-stone-200 py-4">
              <button
                class="w-full flex justify-between items-center text-left"
                @click="faqOpen[3] = !faqOpen[3]"
              >
                <span class="font-body font-semibold text-stone-800">What's your cancellation policy?</span>
                <span class="material-symbols-outlined text-terracotta text-xl flex-shrink-0 ml-4">
                  {{ faqOpen[3] ? 'expand_less' : 'expand_more' }}
                </span>
              </button>
              <p v-show="faqOpen[3]" class="font-body text-sm text-stone-600 leading-relaxed mt-3">
                Full refund up to 14 days before the workshop. 50% refund up to 7 days before. No refund within 7 days, but you're welcome to send someone in your place.
              </p>
            </div>

            <!-- FAQ Item 5 -->
            <div class="border-b border-stone-200 py-4">
              <button
                class="w-full flex justify-between items-center text-left"
                @click="faqOpen[4] = !faqOpen[4]"
              >
                <span class="font-body font-semibold text-stone-800">Are the pieces fired and glazed?</span>
                <span class="material-symbols-outlined text-terracotta text-xl flex-shrink-0 ml-4">
                  {{ faqOpen[4] ? 'expand_less' : 'expand_more' }}
                </span>
              </button>
              <p v-show="faqOpen[4]" class="font-body text-sm text-stone-600 leading-relaxed mt-3">
                Yes. Pieces made in all workshops are fired and glazed in our studio kiln. We'll contact you when they're ready to collect — usually within 2–3 weeks.
              </p>
            </div>

          </div>

          <!-- Right: sticky CTA card -->
          <div>
            <div class="bg-parchment border border-stone-200 p-8 sticky top-24">
              <h3 class="font-headline text-3xl text-stone-800 mb-4 leading-tight">
                Ready to get your hands dirty?
              </h3>
              <p class="font-body text-stone-600 text-sm leading-relaxed mb-6">
                Whether you're booking for yourself, a partner, or an entire team — we'd love to have you in the studio. Private workshops can be tailored entirely to your group.
              </p>
              <a
                href="#"
                class="block bg-moss text-white px-8 py-4 font-body text-sm text-center w-full mt-4 hover:bg-moss-dark transition-colors duration-300"
              >Book a Private Workshop</a>
              <p class="mt-4 text-sm text-stone-600 font-body text-center">
                Or email us at
                <a href="mailto:hello@terraceramics.dk" class="text-terracotta hover:underline">hello@terraceramics.dk</a>
              </p>
            </div>
          </div>

        </div>
      </div>
    </section>

  </main>

  <AppFooter />
</template>

<script setup>
import { ref } from 'vue'
import AppNav from '@/components/AppNav.vue'
import AppFooter from '@/components/AppFooter.vue'

const faqOpen = ref([false, false, false, false, false])

const grainStyle = {
  backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 512 512' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
  backgroundSize: '200px 200px',
}
</script>
