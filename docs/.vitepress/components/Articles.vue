<script setup lang="ts">
import { useData } from 'vitepress';
import { computed } from 'vue';
import { articlesForLocale } from '../articles';
import { data as articles } from '../articles.data';

const props = withDefaults(
    defineProps<{
        limit?: number;
        variant?: 'home' | 'page';
    }>(),
    { limit: 0, variant: 'page' }
);

const { frontmatter, lang } = useData();

const localePrefix = computed(() => {
    const code = (lang.value || 'en').split('-')[0];
    return code === 'en' ? '' : `/${code}`;
});

const allHref = computed(() => `${localePrefix.value}/articles/`);

// Labels come from page frontmatter so the translation sync keeps them in
// sync with the rest of the page (see translatable frontmatter in the docs).
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const heading = computed(() =>
    String(frontmatter.value.articlesHeading || 'Guides & articles')
);
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const subtitle = computed(() => String(frontmatter.value.articlesSubtitle || ''));
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const allLabel = computed(() => String(frontmatter.value.articlesAllLabel || 'All articles'));
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const readLabel = computed(() => String(frontmatter.value.articlesReadLabel || 'Read'));
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const shown = computed(() => {
    const localized = articlesForLocale(articles, localePrefix.value);
    return props.limit > 0 ? localized.slice(0, props.limit) : localized;
});

// Home rows show an icon instead of a description. Keyed by slug because the
// categories are translated; anything new falls back to the book.
const ICONS: Record<string, string> = {
    'airpods-replicas-on-android': 'phone',
    'airpods-replicas-vs-real': 'scale',
    'airreps-studio': 'sliders',
    'are-airpods-replicas-safe': 'shield',
    'best-airpods-replicas-under-50': 'tag',
    'how-to-spot-fake-airpods': 'search',
};
// biome-ignore lint/correctness/noUnusedVariables: used in the template
const iconStyle = (url: string) => ({
    '--article-icon': `url("/icons/home/${ICONS[url.split('/').pop() ?? ''] ?? 'book'}.svg")`,
});
</script>

<template>
  <section v-if="shown.length" :class="['articles', `articles--${variant}`]">
    <div class="articles-head">
      <div>
        <component :is="variant === 'home' ? 'h2' : 'h1'" class="articles-heading">
          {{ heading }}
        </component>
        <p v-if="subtitle && variant === 'page'" class="articles-subtitle">{{ subtitle }}</p>
      </div>
      <a v-if="variant === 'home'" class="articles-all" :href="allHref">
        {{ allLabel }}
      </a>
    </div>

    <div v-if="variant === 'home'" class="article-rows">
      <a v-for="article of shown" :key="article.url" :href="article.url" class="article-row">
        <span class="article-icon" :style="iconStyle(article.url)" aria-hidden="true"></span>
        <h3 class="article-row-title">{{ article.title }}</h3>
      </a>
    </div>

    <div v-else class="articles-grid">
      <a
        v-for="article of shown"
        :key="article.url"
        :href="article.url"
        class="article-card"
      >
        <span v-if="article.category" class="article-chip">{{ article.category }}</span>
        <h3 class="article-title">{{ article.title }}</h3>
        <p class="article-desc">{{ article.description }}</p>
        <span class="article-more">{{ readLabel }}</span>
      </a>
    </div>
  </section>
</template>

<style scoped>
.articles {
  max-width: 1152px;
  margin: 0 auto;
}

.articles--page {
  padding: 40px 24px 72px;
}

.articles--home {
  padding: 0;
}

.articles-head {
  display: flex;
  flex-wrap: wrap;
  gap: 16px;
  align-items: baseline;
  justify-content: space-between;
  margin-bottom: 24px;
}

.articles-heading {
  margin: 0 0 8px;
  font-size: 28px;
  font-weight: 600;
  line-height: 1.25;
  letter-spacing: -0.02em;
  color: var(--vp-c-text-1);
}

.articles--home .articles-head {
  margin: 56px 0 20px;
}

.articles--home .articles-heading {
  padding-top: 0;
  margin: 0;
  border-top: 0;
  font-size: 24px;
  line-height: 32px;
}

.articles-subtitle {
  max-width: 640px;
  margin: 0;
  font-size: 15px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
}

.articles-all {
  font-size: 14px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
  white-space: nowrap;
  text-decoration: none;
}

.articles-all:hover {
  text-decoration: underline;
}

.articles-all:focus-visible,
.article-row:focus-visible,
.article-card:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.articles-grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(320px, 1fr));
  gap: 16px;
}

.article-rows {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 12px;
}

.article-row {
  display: flex;
  gap: 14px;
  align-items: center;
  padding: 14px 16px 14px 14px;
  text-decoration: none;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  transition:
    border-color 0.2s ease,
    transform 0.2s ease;
}

.article-row:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.article-icon {
  display: grid;
  flex: none;
  place-items: center;
  width: 44px;
  height: 44px;
  background: rgba(236, 100, 93, 0.12);
  border-radius: 12px;
}

.article-icon::before {
  width: 24px;
  height: 24px;
  content: "";
  background: var(--vp-c-brand-1);
  -webkit-mask: var(--article-icon) center / contain no-repeat;
  mask: var(--article-icon) center / contain no-repeat;
}

.article-row-title {
  margin: 0;
  font-size: 15px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.article-card {
  display: flex;
  flex-direction: column;
  gap: 10px;
  padding: 20px;
  background-color: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 12px;
  text-decoration: none;
  transition:
    border-color 0.2s ease,
    background-color 0.2s ease,
    transform 0.2s ease;
}

.article-card:hover {
  background-color: var(--vp-c-bg-mute);
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.article-chip {
  align-self: flex-start;
  padding: 3px 10px;
  font-size: 11px;
  font-weight: 600;
  letter-spacing: 0.04em;
  text-transform: uppercase;
  color: var(--vp-c-brand-1);
  background-color: rgba(236, 100, 93, 0.1);
  border: 1px solid rgba(236, 100, 93, 0.3);
  border-radius: 999px;
}

.article-title {
  margin: 0;
  font-size: 17px;
  font-weight: 600;
  line-height: 1.35;
  letter-spacing: -0.01em;
  color: var(--vp-c-text-1);
}

.article-card:hover .article-title {
  color: var(--vp-c-brand-1);
}

.article-desc {
  display: -webkit-box;
  margin: 0;
  overflow: hidden;
  font-size: 14px;
  line-height: 1.6;
  color: var(--vp-c-text-2);
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 3;
  line-clamp: 3;
}

.article-more {
  display: inline-flex;
  gap: 6px;
  align-items: center;
  margin-top: auto;
  padding-top: 6px;
  font-size: 13px;
  font-weight: 600;
  color: var(--vp-c-brand-1);
}

.article-more::after {
  content: "→";
  transition: transform 0.2s ease;
}

.article-card:hover .article-more::after {
  transform: translateX(3px);
}

@media (max-width: 640px) {
  .articles--page {
    padding: 24px 20px 56px;
  }

  .articles--home .articles-head {
    margin: 44px 0 16px;
  }

  .article-rows {
    grid-template-columns: 1fr;
    gap: 10px;
  }
}

@media (min-width: 641px) and (max-width: 960px) {
  .article-rows {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (prefers-reduced-motion: reduce) {
  .article-row:hover {
    transform: none;
  }
}
</style>
