<script setup lang="ts">
import { UButton } from '@uilo/kit-button';
import { UInput } from '@uilo/kit-input';
import { ref } from 'vue';

import { useControllableState } from '@uilo/kit-use-controllable-state';

const PARENT_DEFAULT = '来自父级';
const PARENT_UPDATED = '更新后的值';

const uncontrolled = useControllableState({ defaultValue: '内部状态' });
const parentValue = ref(PARENT_DEFAULT);
const controlled = useControllableState({ value: parentValue, defaultValue: '' });

const toggle = () => {
  parentValue.value = parentValue.value === PARENT_DEFAULT ? PARENT_UPDATED : PARENT_DEFAULT;
  controlled.setState(parentValue.value);
};
</script>

<template>
  <div class="controllable-demo">
    <section class="demo-item">
      <h3 class="demo-item__title">非受控</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="uncontrolled.state.value"
        aria-label="非受控输入"
        @update:model-value="uncontrolled.setState"
      />
      <p class="controllable-demo__hint">由内部状态维护，直接调用 setState 更新。</p>
    </section>
    <section class="demo-item">
      <h3 class="demo-item__title">受控</h3>
      <UInput
        class="controllable-demo__input"
        :model-value="controlled.state.value"
        aria-label="受控输入"
        readonly
      />
      <UButton variant="secondary" @click="toggle">切换父级值</UButton>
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
  max-width: var(--uilo-size-280);
}

.controllable-demo__hint {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
}
</style>
