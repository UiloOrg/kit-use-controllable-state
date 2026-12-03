<script setup lang="ts">
import { ref } from 'vue';

import { useControllableState } from '@uilo/kit-use-controllable-state';

const PARENT_DEFAULT = 'From parent';
const PARENT_UPDATED = 'Updated value';

const uncontrolled = useControllableState({ defaultValue: 'Internal state' });
const parentValue = ref(PARENT_DEFAULT);
const controlled = useControllableState({ value: parentValue, defaultValue: '' });

const update = (event: Event) => {
  uncontrolled.setState((event.target as HTMLInputElement).value);
};

const toggle = () => {
  parentValue.value = parentValue.value === PARENT_DEFAULT ? PARENT_UPDATED : PARENT_DEFAULT;
  controlled.setState(parentValue.value);
};
</script>

<template>
  <div class="controllable-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">Uncontrolled</h3>
      <input
        class="controllable-demo__input"
        :value="uncontrolled.state.value"
        aria-label="Uncontrolled input"
        @input="update"
      />
      <p class="controllable-demo__hint">Kept by internal state and updated through setState.</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">Controlled</h3>
      <input
        class="controllable-demo__input"
        :value="controlled.state.value"
        aria-label="Controlled input"
        readonly
      />
      <button type="button" class="controllable-demo__button" @click="toggle">
        Toggle parent value
      </button>
    </section>
  </div>
</template>

<style scoped>
.controllable-demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo-item {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo-item__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.controllable-demo__input {
  width: min(280px, 100%);
  padding: var(--uilo-space-2) var(--uilo-space-3);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: var(--uilo-color-bg-surface);
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-14);
}

.controllable-demo__button {
  padding: var(--uilo-space-2) var(--uilo-space-4);
  border: 1px solid var(--uilo-color-border-subtle);
  border-radius: var(--uilo-radius-md);
  background: transparent;
  color: var(--uilo-color-text-primary);
  font-size: var(--uilo-font-size-13);
  cursor: pointer;
}

.controllable-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
