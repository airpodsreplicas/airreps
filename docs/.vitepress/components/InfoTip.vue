<script setup lang="ts">
import { nextTick, onBeforeUnmount, ref } from 'vue';

const props = defineProps<{
    text: string;
    href?: string;
    linkLabel?: string;
}>();

const open = ref(false);
const triggerRef = ref<HTMLButtonElement | null>(null);
const pos = ref({ top: 0, left: 0, placement: 'top' as 'top' | 'bottom' });
let closeTimer: ReturnType<typeof setTimeout> | null = null;

function cancelClose() {
    if (closeTimer) {
        clearTimeout(closeTimer);
        closeTimer = null;
    }
}

function position() {
    const el = triggerRef.value;
    if (!el || typeof window === 'undefined') return;
    const rect = el.getBoundingClientRect();
    const width = 264;
    const pad = 12;
    const center = rect.left + rect.width / 2;
    const clampedLeft = Math.max(
        pad + width / 2,
        Math.min(window.innerWidth - pad - width / 2, center),
    );
    const showAbove = rect.top > 130;
    pos.value = {
        top: showAbove ? rect.top - 8 : rect.bottom + 8,
        left: clampedLeft,
        placement: showAbove ? 'top' : 'bottom',
    };
}

function show() {
    cancelClose();
    open.value = true;
    void nextTick(position);
}

function scheduleHide() {
    cancelClose();
    closeTimer = setTimeout(() => {
        open.value = false;
    }, 140);
}

function toggle() {
    if (open.value) {
        cancelClose();
        open.value = false;
    } else {
        show();
    }
}

function onDocClick(e: MouseEvent) {
    if (!open.value) return;
    const target = e.target as Node | null;
    if (triggerRef.value && target && triggerRef.value.contains(target)) return;
    open.value = false;
}

function onKey(e: KeyboardEvent) {
    if (e.key === 'Escape') open.value = false;
}

if (typeof window !== 'undefined') {
    window.addEventListener('click', onDocClick);
    window.addEventListener('keydown', onKey);
    window.addEventListener('scroll', () => {
        if (open.value) position();
    }, { passive: true });
}

onBeforeUnmount(() => {
    cancelClose();
    if (typeof window !== 'undefined') {
        window.removeEventListener('click', onDocClick);
        window.removeEventListener('keydown', onKey);
    }
});
</script>

<template>
    <span class="info-tip-wrap">
        <button
            ref="triggerRef"
            type="button"
            class="info-tip-btn"
            :aria-label="props.text"
            :aria-expanded="open"
            @mouseenter="show"
            @mouseleave="scheduleHide"
            @focus="show"
            @blur="scheduleHide"
            @click.stop="toggle"
        >
            i
        </button>
        <Teleport to="body">
            <div
                v-if="open"
                role="tooltip"
                class="info-tip-pop"
                :class="pos.placement === 'top' ? 'info-tip-top' : 'info-tip-bottom'"
                :style="{ top: `${pos.top}px`, left: `${pos.left}px` }"
                @mouseenter="cancelClose"
                @mouseleave="scheduleHide"
                @click.stop
            >
                <p class="info-tip-text">{{ props.text }}</p>
                <a
                    v-if="props.href"
                    class="info-tip-link"
                    :href="props.href"
                    target="_blank"
                    rel="noreferrer"
                >
                    {{ props.linkLabel || 'AirReps Studio' }} &rarr;
                </a>
            </div>
        </Teleport>
    </span>
</template>

<style scoped>
.info-tip-wrap {
    display: inline-flex;
    align-items: center;
    vertical-align: middle;
    margin-left: 4px;
}

.info-tip-btn {
    display: inline-grid;
    place-items: center;
    width: 16px;
    height: 16px;
    padding: 0;
    border-radius: 999px;
    border: 1px solid var(--vp-c-divider);
    background: var(--vp-c-bg-soft);
    color: var(--vp-c-text-2);
    font-family: var(--vp-font-family-base);
    font-size: 10.5px;
    font-weight: 700;
    font-style: italic;
    line-height: 1;
    cursor: pointer;
    transition: border-color 140ms ease, color 140ms ease, background 140ms ease;
}

.info-tip-btn:hover,
.info-tip-btn:focus-visible {
    border-color: var(--vp-c-brand-1);
    color: var(--vp-c-brand-1);
    background: var(--vp-c-brand-soft);
    outline: none;
}
</style>

<style>
.info-tip-pop {
    position: fixed;
    z-index: 9999;
    width: 264px;
    max-width: calc(100vw - 24px);
    padding: 10px 12px;
    border-radius: 10px;
    border: 1px solid var(--vp-c-divider);
    background: var(--vp-c-bg-elv, #1b1b1f);
    color: var(--vp-c-text-1);
    box-shadow: 0 12px 32px -6px rgb(0 0 0 / 0.45);
    font-size: 12.5px;
    line-height: 1.5;
    text-align: left;
    pointer-events: auto;
}

.info-tip-top {
    transform: translate(-50%, -100%);
}

.info-tip-bottom {
    transform: translate(-50%, 0);
}

.info-tip-text {
    margin: 0;
    color: var(--vp-c-text-1);
}

.info-tip-link {
    display: inline-block;
    margin-top: 6px;
    font-size: 12px;
    font-weight: 600;
    color: var(--vp-c-brand-1);
    text-decoration: none;
}

.info-tip-link:hover {
    text-decoration: underline;
}
</style>
