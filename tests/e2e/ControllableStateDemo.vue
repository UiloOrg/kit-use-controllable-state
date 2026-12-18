<script setup lang="ts">
import { ref } from 'vue';

import { useControllableState } from '@uilo/kit-use-controllable-state';

const uncontrolledLog = ref('');
const uncontrolled = useControllableState({
  defaultValue: 'alpha',
  onChange: (value) => {
    uncontrolledLog.value = value;
  },
});

const onUncontrolledInput = (event: Event) => {
  const target = event.target as HTMLInputElement;
  uncontrolled.setState(target.value);
};

const silent = useControllableState({ defaultValue: 'silent' });
const onSilentSet = () => {
  silent.setState('silent-2');
};

const parentValue = ref<string | undefined>('parent-1');
const controlledLog = ref('');
const controlled = useControllableState({
  value: parentValue,
  defaultValue: 'inner-default',
  onChange: (value) => {
    controlledLog.value = value;
  },
});

const onControlledSet = () => {
  controlled.setState('local-write');
};

const setParentValue = (value: string | undefined) => {
  parentValue.value = value;
};
</script>

<template>
  <main id="controllable-demo" class="demo">
    <section id="cs-uncontrolled" class="demo__section">
      <h2 class="demo__title">非受控状态</h2>
      <input
        id="cs-uncontrolled-input"
        class="demo__input"
        :value="uncontrolled.state.value"
        aria-label="非受控输入"
        @input="onUncontrolledInput"
      />
      <p id="cs-uncontrolled-state">{{ uncontrolled.state.value }}</p>
      <p id="cs-uncontrolled-log">{{ uncontrolledLog }}</p>
    </section>

    <section id="cs-silent" class="demo__section">
      <h2 class="demo__title">无 onChange 回调</h2>
      <button id="cs-silent-btn" type="button" @click="onSilentSet">写入静默状态</button>
      <p id="cs-silent-state">{{ silent.state.value }}</p>
    </section>

    <section id="cs-controlled" class="demo__section">
      <h2 class="demo__title">受控状态</h2>
      <p id="cs-controlled-state">{{ controlled.state.value }}</p>
      <p id="cs-controlled-log">{{ controlledLog }}</p>
      <button id="cs-controlled-set" type="button" @click="onControlledSet">本地写入</button>
      <button id="cs-controlled-next" type="button" @click="setParentValue('parent-2')">
        父级更新
      </button>
      <button id="cs-controlled-clear" type="button" @click="setParentValue(undefined)">
        父级置空
      </button>
    </section>
  </main>
</template>

<style scoped>
.demo {
  display: grid;
  gap: var(--uilo-space-4);
  justify-items: start;
}

.demo__section {
  display: grid;
  gap: var(--uilo-space-2);
  justify-items: start;
}

.demo__title {
  margin: 0;
  color: var(--uilo-color-text-secondary);
  font-size: var(--uilo-font-size-13);
  font-weight: var(--uilo-font-weight-medium);
}

.demo__input {
  max-width: var(--uilo-size-280);
}
</style>
