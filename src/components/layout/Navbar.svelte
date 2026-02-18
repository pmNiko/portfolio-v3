<script lang="ts">
  import { onMount } from 'svelte';
  import { Sun, Moon, Menu, X } from 'lucide-svelte';
  import { theme } from '../../stores/theme';
  import { language, t } from '../../stores/language';

  let scrolled = $state(false);
  let mobileOpen = $state(false);
  let currentTheme = $state<'light' | 'dark'>('light');
  let currentLang = $state<'es' | 'en'>('es');

  const navItems = [
    { key: 'skills' as const, href: '#skills' },
    { key: 'projects' as const, href: '#projects' },
    { key: 'about' as const, href: '#about' },
    { key: 'contact' as const, href: '#contact' },
  ];

  onMount(() => {
    theme.init();
    language.init();

    const unsubTheme = theme.subscribe((v) => (currentTheme = v));
    const unsubLang = language.subscribe((v) => (currentLang = v));

    const onScroll = () => {
      scrolled = window.scrollY > 20;
    };
    window.addEventListener('scroll', onScroll, { passive: true });

    return () => {
      unsubTheme();
      unsubLang();
      window.removeEventListener('scroll', onScroll);
    };
  });

  function scrollTo(href: string) {
    mobileOpen = false;
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  }

  function getLabelForKey(key: string) {
    const nav = $t?.nav;
    if (!nav) return key;
    return nav[key as keyof typeof nav] ?? key;
  }
</script>

<header
  class="fixed top-0 left-0 right-0 z-50 transition-all duration-300
    {scrolled
    ? 'border-b border-[rgb(var(--border))] backdrop-blur-xl bg-[rgb(var(--bg-primary))]/80 shadow-sm'
    : 'bg-transparent'}"
>
  <nav class="max-w-6xl mx-auto px-6 py-4 flex justify-between items-center">
    <!-- Logo -->
    <button
      onclick={() => scrollTo('#home')}
      class="flex items-center gap-2 group"
      aria-label="Ir al inicio"
    >
      <img
        src="{import.meta.env.BASE_URL}icons/nk2.png"
        alt="NK logo"
        class="w-14 h-14 object-contain -my-3 transition-transform duration-300 group-hover:scale-105
          {currentTheme === 'light' ? 'drop-shadow-[0_0_3px_rgba(0,0,0,0.3)]' : ''}"
      />
    </button>

    <!-- Desktop nav -->
    <div class="hidden md:flex items-center gap-8">
      {#each navItems as item}
        <button
          onclick={() => scrollTo(item.href)}
          class="text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--accent))] transition-colors duration-200 font-medium text-sm"
        >
          {getLabelForKey(item.key)}
        </button>
      {/each}
    </div>

    <!-- Controls -->
    <div class="flex items-center gap-2">
      <!-- Theme toggle -->
      <button
        onclick={() => theme.toggle()}
        class="p-2 rounded-lg text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--accent))]
          hover:bg-[rgb(var(--bg-secondary))] transition-all duration-200"
        aria-label={currentTheme === 'dark' ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'}
      >
        {#if currentTheme === 'dark'}
          <Sun size={18} />
        {:else}
          <Moon size={18} />
        {/if}
      </button>

      <!-- Language toggle -->
      <button
        onclick={() => language.toggle()}
        class="p-2 rounded-lg text-sm font-semibold text-[rgb(var(--text-secondary))]
          hover:text-[rgb(var(--accent))] hover:bg-[rgb(var(--bg-secondary))]
          transition-all duration-200 min-w-[40px]"
        aria-label={currentLang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
      >
        {currentLang === 'es' ? '🇦🇷' : '🇺🇸'}
      </button>

      <!-- Mobile menu button -->
      <button
        onclick={() => (mobileOpen = !mobileOpen)}
        class="md:hidden p-2 rounded-lg text-[rgb(var(--text-secondary))]
          hover:text-[rgb(var(--accent))] hover:bg-[rgb(var(--bg-secondary))]
          transition-all duration-200"
        aria-label={mobileOpen ? 'Cerrar menú' : 'Abrir menú'}
        aria-expanded={mobileOpen}
      >
        {#if mobileOpen}
          <X size={20} />
        {:else}
          <Menu size={20} />
        {/if}
      </button>
    </div>
  </nav>

  <!-- Mobile menu -->
  {#if mobileOpen}
    <div class="md:hidden border-t border-[rgb(var(--border))] bg-[rgb(var(--bg-primary))]/95 backdrop-blur-xl px-6 pb-6 pt-4 flex flex-col gap-3">
      {#each navItems as item}
        <button
          onclick={() => scrollTo(item.href)}
          class="text-left text-[rgb(var(--text-secondary))] hover:text-[rgb(var(--accent))]
            transition-colors duration-200 font-medium py-2"
        >
          {getLabelForKey(item.key)}
        </button>
      {/each}
    </div>
  {/if}
</header>
