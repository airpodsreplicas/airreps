<script setup lang="ts">
import { onMounted, ref } from 'vue';

// The home page's "Current top picks": one pick shown large, a tile per pick
// to switch. The picks stay a plain Markdown list in each index.md, so the
// translation sync, crawlers and visitors without JavaScript get all of them;
// the tiles are read from that list and can't drift from it.
interface Tile {
    icon: string;
    name: string;
    price: string;
}

const list = ref<HTMLElement | null>(null);
const tiles = ref<Tile[]>([]);
const active = ref(0);
let picks: HTMLElement[] = [];

const iconFor = (name: string) => {
    if (name.includes('Max')) {
        return 'airpods-max';
    }
    return name.includes('Pro') ? 'airpods-pro' : 'airpods';
};

const show = (index: number) => {
    active.value = index;
    for (const [i, pick] of picks.entries()) {
        pick.classList.toggle('is-on', i === index);
    }
};

onMounted(() => {
    picks = [...(list.value?.querySelectorAll<HTMLElement>('li') ?? [])];
    tiles.value = picks.map((pick) => {
        const name = pick.querySelector('strong')?.textContent?.trim() ?? '';
        const price = pick.querySelector('.pick-price')?.textContent ?? '';
        return {
            icon: `url("/icons/airpods/${iconFor(name)}.svg")`,
            // "AirPods Pro 3 V7 TB" -> "Pro 3 V7 TB", but "AirPods 4 V3 TB" stays.
            name: name.replace(/^AirPods (?=Pro|Max)/u, ''),
            // "$48 · Jenny only" -> "$48"
            price: price.split(' · ')[0],
        };
    });
    // Hidden pictures don't lazy-load; fetch them now so a switch is instant.
    for (const img of list.value?.querySelectorAll('img') ?? []) {
        img.loading = 'eager';
    }
    show(0);
});
</script>

<template>
  <div :class="['pick-cards', 'home-picks', { 'is-ready': tiles.length }]">
    <div ref="list" aria-live="polite"><slot /></div>
    <div v-if="tiles.length" class="home-picks-tiles">
      <button
        v-for="(tile, index) of tiles"
        :key="tile.name"
        type="button"
        class="home-picks-tile"
        :aria-pressed="index === active"
        :style="{ '--tile-icon': tile.icon }"
        @click="show(index)"
      >
        <span class="home-picks-tile-name">{{ tile.name }}</span>
        <span class="home-picks-tile-price">{{ tile.price }}</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.home-picks-tiles {
  display: grid;
  grid-template-columns: repeat(6, minmax(0, 1fr));
  gap: 12px;
}

.home-picks-tile {
  display: flex;
  flex-direction: column;
  gap: 2px;
  align-items: center;
  padding: 14px 8px 12px;
  font: inherit;
  text-align: center;
  cursor: pointer;
  background: var(--vp-c-bg-soft);
  border: 1px solid var(--vp-c-divider);
  border-radius: 16px;
  transition:
    border-color 0.2s,
    transform 0.2s ease;
}

.home-picks-tile::before {
  width: 40px;
  height: 30px;
  margin-bottom: 6px;
  content: "";
  background: var(--vp-c-brand-1);
  -webkit-mask: var(--tile-icon) center / contain no-repeat;
  mask: var(--tile-icon) center / contain no-repeat;
}

.home-picks-tile:hover {
  border-color: var(--vp-c-brand-1);
  transform: translateY(-2px);
}

.home-picks-tile[aria-pressed="true"] {
  border-color: var(--vp-c-brand-1);
  box-shadow: inset 0 0 0 1px var(--vp-c-brand-1);
}

.home-picks-tile:focus-visible {
  outline: 2px solid var(--vp-c-brand-1);
  outline-offset: 2px;
}

.home-picks-tile-name {
  font-size: 13px;
  font-weight: 600;
  line-height: 1.3;
  color: var(--vp-c-text-1);
}

.home-picks-tile-price {
  font-size: 12px;
  font-variant-numeric: tabular-nums;
  line-height: 1.35;
  color: var(--vp-c-text-2);
}

@media (max-width: 960px) {
  .home-picks-tiles {
    grid-template-columns: repeat(3, minmax(0, 1fr));
  }
}

@media (max-width: 640px) {
  .home-picks-tiles {
    gap: 8px;
  }

  .home-picks-tile {
    padding: 12px 4px 10px;
    border-radius: 14px;
  }

  .home-picks-tile-name {
    font-size: 12px;
  }
}

@media (prefers-reduced-motion: reduce) {
  .home-picks-tile:hover {
    transform: none;
  }
}
</style>
