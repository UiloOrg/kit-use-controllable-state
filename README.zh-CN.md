# @uilo/kit-use-controllable-state

[English](https://github.com/UiloOrg/kit-use-controllable-state/blob/main/README.md) | 简体中文

统一受控与非受控状态，供 `v-model` 组件复用。

- 文档：[uilo.dev/zh-CN/components/kit-use-controllable-state](https://uilo.dev/zh-CN/components/kit-use-controllable-state)

## 安装

```bash
pnpm add @uilo/kit-use-controllable-state
```

## 使用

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

- 传入 `value` 时为受控模式，`setState` 只触发 `onChange`。
- 未传 `value` 时使用内部状态，`defaultValue` 为初始值。
- 依赖 Vue 3.5+。
