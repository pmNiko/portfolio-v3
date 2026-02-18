<script lang="ts">
  import { onMount } from 'svelte';
  import { t } from '../../stores/language';

  let sectionRef: HTMLElement;
  let visible = $state(false);

  onMount(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          visible = true;
          observer.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(sectionRef);
    return () => observer.disconnect();
  });
</script>

<section
  bind:this={sectionRef}
  id="about"
  class="section-padding bg-[rgb(var(--bg-primary))]"
>
  <div class="max-w-6xl mx-auto">
    <!-- Header -->
    <div
      class="mb-12 transition-all duration-600
        {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}"
    >
      <h2 class="text-4xl font-bold text-[rgb(var(--text-primary))] mb-3">
        {$t?.about?.title ?? 'Sobre mí'}
      </h2>
    </div>

    <div class="grid md:grid-cols-3 gap-12">
      <!-- Main text -->
      <div
        class="md:col-span-2 space-y-5 transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}"
        style="transition-delay: 100ms"
      >
        <p class="text-base leading-relaxed text-[rgb(var(--text-secondary))]">
          {$t?.about?.text1 ?? ''}
        </p>
        <p class="text-base leading-relaxed text-[rgb(var(--text-secondary))]">
          {$t?.about?.text2 ?? ''}
        </p>
        <p class="text-base leading-relaxed text-[rgb(var(--text-secondary))]">
          {$t?.about?.text3 ?? ''}
        </p>
      </div>

      <!-- Side stats -->
      <div
        class="space-y-4 transition-all duration-700
          {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}"
        style="transition-delay: 200ms"
      >
        {#each [
          { label: 'Años de experiencia', value: '8+' },
          { label: 'Proyectos completados', value: '20+' },
          { label: 'Tecnologías', value: '15+' },
        ] as stat}
          <div
            class="p-5 rounded-2xl border border-[rgb(var(--border))]
              bg-[rgb(var(--bg-secondary))] group hover:border-[rgb(var(--accent))]/40
              transition-all duration-200"
          >
            <div class="text-3xl font-extrabold gradient-text mb-1">{stat.value}</div>
            <div class="text-sm text-[rgb(var(--text-secondary))]">{stat.label}</div>
          </div>
        {/each}
      </div>
    </div>

    <!-- Philosophy -->
    <div
      class="mt-16 transition-all duration-700
        {visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}"
      style="transition-delay: 300ms"
    >
      <h3 class="text-2xl font-bold text-[rgb(var(--text-primary))] mb-6">
        {$t?.about?.philosophyTitle ?? 'Filosofía'}
      </h3>
      <p class="text-base leading-relaxed text-[rgb(var(--text-secondary))] mb-8 max-w-3xl">
        {$t?.about?.philosophyText ?? ''}
      </p>

      <!-- Quote block -->
      <blockquote
        class="relative pl-6 border-l-4 border-[rgb(var(--accent))]
          rounded-r-2xl p-6 bg-[rgb(var(--bg-secondary))]
          max-w-3xl"
      >
        <div
          class="absolute top-3 left-6 text-6xl text-[rgb(var(--accent))]/20 font-serif leading-none"
          aria-hidden="true"
        >
          "
        </div>
        <p class="text-base italic text-[rgb(var(--text-secondary))] leading-relaxed relative z-10">
          {$t?.about?.philosophyQuote ?? ''}
        </p>
      </blockquote>
    </div>
  </div>
</section>
