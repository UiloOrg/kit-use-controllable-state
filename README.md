# @uilo/kit-use-controllable-state

English | [简体中文](https://github.com/UiloOrg/kit-use-controllable-state/blob/main/README.zh-CN.md)

Unified controlled and uncontrolled state for `v-model` components.

- Documentation: [uilo.dev/components/kit-use-controllable-state](https://uilo.dev/components/kit-use-controllable-state)

## Install

```bash
pnpm add @uilo/kit-use-controllable-state
```

## Usage

```ts
import { ref } from 'vue';
import { useControllableState } from '@uilo/kit-use-controllable-state';

const value = ref<string>();
const { state, setState } = useControllableState({
  value,
  defaultValue: '',
  onChange: (next) => emit('update:modelValue', next),
});
```

- Passing `value` enables controlled mode; `setState` only calls `onChange`.
- Without `value`, internal state is used with `defaultValue` as the initial value.
- Requires Vue 3.5+.
