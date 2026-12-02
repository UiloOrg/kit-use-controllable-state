# Controllable state @uilo/kit-use-controllable-state

English | [简体中文](https://github.com/UiloOrg/kit-use-controllable-state/blob/main/README.zh-CN.md)

> Auto-generated. Edit `content/zh-CN.md` in this package, then run `pnpm docs:gen`.

Unified controlled and uncontrolled state for `v-model` components.

- Category：Composables
- Since：0.1.1
- Repository：[UiloOrg/kit-use-controllable-state](https://github.com/UiloOrg/kit-use-controllable-state)
- Documentation：[uilo.dev/components/kit-use-controllable-state](https://uilo.dev/components/kit-use-controllable-state)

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

## API

### Functions

#### `useControllableState`

```ts
useControllableState<T>(options: ControllableStateOptions<T>): ControllableState<T>
```

| Parameter | Type                          | Default | Description |
| --------- | ----------------------------- | ------- | ----------- |
| `options` | `ControllableStateOptions<T>` | —       | —           |

**Returns**：`ControllableState<T>`

### Type definitions

#### `ControllableStateOptions`

| Field          | Type                  | Default | Description |
| -------------- | --------------------- | ------- | ----------- |
| `value?`       | `Ref<T \| undefined>` | `—`     | —           |
| `defaultValue` | `T`                   | `—`     | —           |
| `onChange?`    | `(value: T) => void`  | `—`     | —           |

#### `ControllableState`

| Field      | Type                 | Default | Description |
| ---------- | -------------------- | ------- | ----------- |
| `state`    | `Ref<T>`             | `—`     | —           |
| `setState` | `(value: T) => void` | `—`     | —           |
